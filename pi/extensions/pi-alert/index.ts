/**
 * Pi Alert — a self-contained turn-completion notifier for Pi.
 *
 * When the agent finishes a full run (all turns, retries, and queued
 * follow-ups settled — `agent_settled`, not the per-turn events), this
 * extension fires a silent desktop notification and plays the bundled
 * ping.wav at the same time.
 *
 * Both helpers are fire-and-forget: they are spawned detached and their
 * failures are logged to stderr without ever interrupting Pi.
 *
 * Requires the Linux tools `notify-send` (libnotify) and `paplay`
 * (PulseAudio/PipeWire) on PATH. No other dependencies.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Spawn a short-lived helper process without waiting for it.
 *
 * The child is unref'd so it never keeps Pi alive, and spawn failures
 * (e.g. the tool is not installed) are logged instead of thrown.
 *
 * @param command - Executable to run.
 * @param args - Command-line arguments.
 */
function fire(command: string, args: string[]): void {
	const child = spawn(command, args, { stdio: "ignore" });
	child.once("error", (error) => console.error(`pi-alert: ${error.message}`));
	child.unref();
}

/**
 * Extension entry point.
 *
 * Aborted runs (Esc) and headless/RPC sessions (no interactive UI) are
 * skipped since there is nobody around to alert.
 *
 * @param pi - Extension API provided by Pi.
 */
export default function (pi: ExtensionAPI) {
	pi.on("agent_settled", (event, ctx) => {
		if (event.aborted) return; // user cancelled the run; stay quiet
		if (ctx.hasUI === false) return; // headless/RPC run; nobody to alert

		fire("notify-send", [
			"--hint=string:sound-name:none", // no desktop sound; the ping covers it
			"--hint=int:transient:1", // do not persist in notification history
			"--expire-time=5000",
			"Pi",
			"Ready for input",
		]);
		fire("paplay", [path.join(path.dirname(fileURLToPath(import.meta.url)), "ping.wav")]);
	});
}
