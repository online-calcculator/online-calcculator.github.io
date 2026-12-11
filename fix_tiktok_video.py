#!/usr/bin/env python3
"""Repair the previous SnagBox YouTube MP4 audio patch without changing other platforms.

Run from the SnagBox repository root (where docker-compose.yml exists).
This patch only updates src/engine/ytdlp/args.ts and creates a backup.
"""
from pathlib import Path
import sys

PATH = Path('src/engine/ytdlp/args.ts')
COMPOSE = Path('docker-compose.yml')

PREVIOUS_PATCH_MARKER = 'export function mp4AudioCompatibleSelector(quality: VideoQuality): string {'
ORIGINAL_CONTAINER_LINE = '    const container = VIDEO_FORMATS.includes(format) ? format : "mp4";'
ORIGINAL_GLOBAL_SELECTOR = 'container === "mp4" ? mp4AudioCompatibleSelector(quality) : videoFormatSelector(quality)'
ORIGINAL_GLOBAL_CONVERSION = 'if (container === "mp4" && request.videoCodec !== "h264") {'

YOUTUBE_ONLY_SELECTOR = 'container === "mp4" && isYouTube ? mp4AudioCompatibleSelector(quality) : videoFormatSelector(quality)'
YOUTUBE_ONLY_CONVERSION = 'if (container === "mp4" && isYouTube && request.videoCodec !== "h264") {'

PLATFORM_GUARD = '''    // Apply the AAC/M4A compatibility fix to YouTube only.
    // TikTok, Instagram, Facebook and other sites keep their original yt-dlp selection.
    const host = new URL(request.url).hostname.toLowerCase();
    const isYouTube =
      host === "youtube.com" || host.endsWith(".youtube.com") ||
      host === "youtu.be" ||
      host === "youtube-nocookie.com" || host.endsWith(".youtube-nocookie.com");
'''


def main():
    if not PATH.is_file() or not COMPOSE.is_file():
        print('ERROR: Open terminal in the SnagBox BACKEND folder (contains docker-compose.yml).')
        return 1
    code = PATH.read_text(encoding='utf-8')
    if YOUTUBE_ONLY_SELECTOR in code and YOUTUBE_ONLY_CONVERSION in code:
        print('OK: Platform-specific fix is already installed. Nothing changed.')
        return 0
    if PREVIOUS_PATCH_MARKER not in code:
        print('NOT CHANGED: Previous global YouTube audio patch was not found.')
        print('This script only repairs that specific previous patch; please share args.ts for diagnosis.')
        return 2
    needles = [ORIGINAL_CONTAINER_LINE, ORIGINAL_GLOBAL_SELECTOR, ORIGINAL_GLOBAL_CONVERSION]
    for needle in needles:
        if code.count(needle) != 1:
            print('NOT CHANGED: Expected code not found exactly once:', needle)
            print('Your backend differs from the previous patch. Share src/engine/ytdlp/args.ts.')
            return 3
    backup = PATH.with_name('args.ts.before-tiktok-fix.bak')
    if backup.exists():
        print('NOT CHANGED: Existing backup found at', backup)
        print('To avoid overwriting your backup, inspect/move it before rerunning.')
        return 4
    patched = code.replace(ORIGINAL_CONTAINER_LINE, ORIGINAL_CONTAINER_LINE + '\n' + PLATFORM_GUARD.rstrip(), 1)
    patched = patched.replace(ORIGINAL_GLOBAL_SELECTOR, YOUTUBE_ONLY_SELECTOR, 1)
    patched = patched.replace(ORIGINAL_GLOBAL_CONVERSION, YOUTUBE_ONLY_CONVERSION, 1)
    assert patched.count('const isYouTube =') == 1
    assert ORIGINAL_GLOBAL_SELECTOR not in patched and ORIGINAL_GLOBAL_CONVERSION not in patched
    assert YOUTUBE_ONLY_SELECTOR in patched and YOUTUBE_ONLY_CONVERSION in patched
    backup.write_text(code, encoding='utf-8')
    PATH.write_text(patched, encoding='utf-8')
    print('SUCCESS: TikTok and other platforms use original video selection again.')
    print('SUCCESS: YouTube AAC audio fix remains active for YouTube only.')
    print('Backup:', backup)
    print('NEXT: docker compose up -d --build')
    print('Then download a NEW TikTok MP4 video and a NEW YouTube MP4 to verify.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
