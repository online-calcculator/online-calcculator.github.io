#!/usr/bin/env python3
"""SnagBox (fabwaseem/snagbox) MP4 audio compatibility hotfix.
Run from the repository root: python fix_youtube_audio.py
Only patches src/engine/ytdlp/args.ts; creates a .bak copy first.
"""
from pathlib import Path
import sys

source = Path('src/engine/ytdlp/args.ts')
if not source.is_file():
    print('ERROR: Run this script from your SnagBox backend folder (the folder with docker-compose.yml).')
    sys.exit(1)

code = source.read_text(encoding='utf-8')
marker = 'export function mp4AudioCompatibleSelector(quality: VideoQuality): string {'
if marker in code:
    print('Audio patch is already applied. No changes made.')
    sys.exit(0)

original_selector = '''export function videoFormatSelector(quality: VideoQuality): string {
  if (quality === "highest") return "bestvideo*+bestaudio/best";
  if (quality === "lowest") return "worstvideo*+worstaudio/worst";
  const height = parseInt(quality, 10);
  return `bestvideo[height<=${height}]+bestaudio/best[height<=${height}]/best`;
}
'''

new_selector = original_selector + '''
/**
 * Prefer MP4 video with AAC/M4A audio, to avoid silent playback in MP4 players.
 * If AAC audio is unavailable, allow another audio codec and convert it to AAC
 * when FFmpeg merges the streams (see the MP4-only postprocessor args below).
 */
export function mp4AudioCompatibleSelector(quality: VideoQuality): string {
  if (quality === "highest") {
    return "bestvideo[ext=mp4]+bestaudio[ext=m4a]/bestvideo+bestaudio[ext=m4a]/bestvideo+bestaudio/best[ext=mp4]/best";
  }
  if (quality === "lowest") {
    return "worstvideo[ext=mp4]+worstaudio[ext=m4a]/worstvideo+worstaudio[ext=m4a]/worstvideo+worstaudio/worst[ext=mp4]/worst";
  }
  const height = parseInt(quality, 10);
  return `bestvideo[height<=${height}][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=${height}]+bestaudio[ext=m4a]/bestvideo[height<=${height}]+bestaudio/best[height<=${height}][ext=mp4]/best[height<=${height}]`;
}
'''

original_builder = '''    args.push("-f", videoFormatSelector(quality), "--merge-output-format", container === "gif" ? "mp4" : container);
    if (container === "gif") args.push("--recode-video", "gif");'''

new_builder = '''    args.push(
      "-f",
      container === "mp4" ? mp4AudioCompatibleSelector(quality) : videoFormatSelector(quality),
      "--merge-output-format",
      container === "gif" ? "mp4" : container,
    );
    if (container === "mp4" && request.videoCodec !== "h264") {
      // Re-encode only the merged audio to AAC; video remains stream-copied.
      // This also handles fallback sources whose best audio is Opus/WebM.
      args.push("--postprocessor-args", "Merger+ffmpeg_o:-c:a aac -b:a 192k");
    }
    if (container === "gif") args.push("--recode-video", "gif");'''

if code.count(original_selector) != 1 or code.count(original_builder) != 1:
    print('ERROR: This backend code differs from the version checked on GitHub.')
    print('No changes made. Share src/engine/ytdlp/args.ts for a compatible patch.')
    sys.exit(2)

backup = source.with_suffix('.ts.bak')
if backup.exists():
    print(f'ERROR: Backup {backup} already exists. Please move it before retrying.')
    sys.exit(3)
backup.write_text(code, encoding='utf-8')
patched = code.replace(original_selector, new_selector, 1).replace(original_builder, new_builder, 1)
source.write_text(patched, encoding='utf-8')
print('SUCCESS: Patched src/engine/ytdlp/args.ts')
print(f'Backup saved to: {backup}')
print('NEXT: docker compose up -d --build')
print('Then download the YouTube video again (old downloads are unchanged).')
