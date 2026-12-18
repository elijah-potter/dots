import { readFileSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Key } from "@earendil-works/pi-tui";

type ShortcutKey = Parameters<ExtensionAPI["registerShortcut"]>[0];

const configFile = new URL("./advanced-shortcuts.json", import.meta.url);
const baseKeys = new Map(
  [..."abcdefghijklmnopqrstuvwxyz0123456789", ...Object.values(Key)].flatMap((key) =>
    typeof key === "string" ? [[key.toLowerCase(), key] as const] : [],
  ),
);
const modifierOrder = ["ctrl", "shift", "alt", "super"];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const hasText = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

function normalizeKey(value: unknown): ShortcutKey | undefined {
  if (!hasText(value)) return;

  const match = /^(?:(.+)\+)?(\+|[^+]+)$/.exec(value.trim().toLowerCase());
  if (!match) return;

  const [, prefix, key] = match;
  const parts = prefix?.split("+") ?? [];
  const baseKey = baseKeys.get(key === "esc" ? "escape" : key === "return" ? "enter" : key);
  const modifiers = modifierOrder.filter((modifier) => parts.includes(modifier));

  if (!baseKey || modifiers.length !== parts.length) return;
  return [...modifiers, baseKey].join("+") as ShortcutKey;
}

function validateShortcut(entry: unknown, registeredKeys: ReadonlySet<ShortcutKey>) {
  if (!isRecord(entry) || !hasText(entry.description) || !isRecord(entry.action)) {
    return "expected a key, description, and action.";
  }

  const key = normalizeKey(entry.key);
  if (!key) return "invalid Pi key.";
  if (registeredKeys.has(key)) return `duplicate key "${key}".`;

  const { type, text } = entry.action;
  if (type !== "sendMessage" || !hasText(text)) {
    return "expected a sendMessage action with non-empty text.";
  }

  return { key, description: entry.description, text };
}

export default function advancedShortcuts(pi: ExtensionAPI) {
  const config: unknown = JSON.parse(readFileSync(configFile, "utf8"));
  if (!isRecord(config) || !Array.isArray(config.shortcuts)) {
    throw new Error("advanced-shortcuts.json must contain a shortcuts array.");
  }

  const registeredKeys = new Set<ShortcutKey>();
  const warnings: string[] = [];

  for (const [index, entry] of config.shortcuts.entries()) {
    const shortcut = validateShortcut(entry, registeredKeys);
    if (typeof shortcut === "string") {
      warnings.push(`shortcuts[${index}]: ${shortcut}`);
      continue;
    }

    const { key, description, text } = shortcut;
    registeredKeys.add(key);
    pi.registerShortcut(key, {
      description,
      handler: async (ctx) => {
        if (ctx.isIdle() && !ctx.hasPendingMessages() && ctx.ui.getEditorText() === "") {
          pi.sendUserMessage(text);
        }
      },
    });
  }

  if (warnings.length > 0) {
    pi.on("session_start", (_event, ctx) => {
      const message = `Advanced Shortcuts (advanced-shortcuts.json):\n${warnings.join("\n")}`;
      if (ctx.hasUI) ctx.ui.notify(message, "warning");
      else console.error(message);
    });
  }
}
