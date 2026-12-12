const { spawn, spawnSync } = require("node:child_process");

const migration = spawnSync("./node_modules/.bin/prisma", ["migrate", "deploy"], {
  stdio: "inherit",
  env: process.env,
});
if (migration.error) throw migration.error;
if (migration.status !== 0) process.exit(migration.status ?? 1);

const api = spawn(process.execPath, ["dist/main"], { stdio: "inherit", env: process.env });
const gateway = spawn(process.execPath, ["gateway/server.js"], {
  stdio: "inherit",
  env: process.env,
});

let shuttingDown = false;
let exitCode = 0;
const children = [api, gateway];

function stopChildren(signal = "SIGTERM") {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) child.kill(signal);
  }
  const forceExit = setTimeout(() => {
    for (const child of children) {
      if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
    }
  }, 20_000);
  forceExit.unref();
}

for (const child of children) {
  child.on("error", (error) => {
    console.error("Failed to start child process:", error);
    exitCode = 1;
    stopChildren();
  });
  child.on("exit", (code, signal) => {
    if (!shuttingDown) {
      console.error(`Child process exited unexpectedly (code=${code}, signal=${signal}).`);
      exitCode = code && code !== 0 ? code : 1;
      stopChildren();
    }
  });
}

process.on("SIGTERM", () => stopChildren("SIGTERM"));
process.on("SIGINT", () => stopChildren("SIGINT"));

let closed = 0;
for (const child of children) {
  child.on("close", () => {
    closed += 1;
    if (closed === children.length) process.exit(exitCode);
  });
}
