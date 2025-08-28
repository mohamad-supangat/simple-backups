import { spawn } from "bun";

export default async function (outputPath: string, command: string) {
  const args = ["-c", command];

  const runner = spawn({
    cmd: ["sh", ...args],
    stdout: Bun.file(outputPath),
    stderr: "pipe",
  });

  const stderr = await new Response(runner.stderr).text();
  if (stderr) {
    console.error("Error:", stderr);
  }

  const exitCode = await runner.exited;
  if (exitCode === 0) {
    return outputPath;
  } else {
    console.error(`runner failed with exit code ${exitCode}`);
  }
}
