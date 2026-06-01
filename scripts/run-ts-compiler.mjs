#!/usr/bin/env node

import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const shouldUseTsc = process.env.PI_FORCE_TSC === "1" || process.arch === "loong64";
const command = shouldUseTsc ? "tsc" : "tsgo";

if (shouldUseTsc) {
	console.error(`[pi build] using tsc fallback on ${process.platform}/${process.arch}`);
}

const result = spawnSync(command, args, {
	stdio: "inherit",
	shell: process.platform === "win32",
});

if (result.error) {
	console.error(`[pi build] failed to launch ${command}: ${result.error.message}`);
	process.exit(1);
}
