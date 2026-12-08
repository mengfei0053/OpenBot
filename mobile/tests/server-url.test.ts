/**
 * This fork's OpenBot Mobile is built for the owner's self-hosted OpenBot. The address is a build
 * default: `.env.example` for a local run, and every EAS profile env that sets
 * `EXPO_PUBLIC_SERVER_URL`. Other tests may still use `api.open.bot` as a fixture URL.
 */

import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const SELF_HOST = "https://openbot.mengfei.tech";
const mobile = join(import.meta.dir, "..");

function read(name: string) {
  return readFileSync(join(mobile, name), "utf8");
}

test("the example env points the app at the self-hosted OpenBot", () => {
  const example = read(".env.example");
  const assigned = example
    .split("\n")
    .filter((line) => line.startsWith("EXPO_PUBLIC_SERVER_URL="));
  expect(assigned).toEqual([`EXPO_PUBLIC_SERVER_URL=${SELF_HOST}`]);
  const project = example
    .split("\n")
    .filter((line) => line.startsWith("EXPO_PUBLIC_EAS_PROJECT_ID="));
  expect(project).toEqual(["EXPO_PUBLIC_EAS_PROJECT_ID="]);
});

test("every EAS build env that names a server uses the self-hosted OpenBot", () => {
  const eas = JSON.parse(read("eas.json")) as {
    build: Record<string, { env?: Record<string, string> }>;
  };
  const named = Object.entries(eas.build).flatMap(([profile, config]) => {
    const url = config.env?.EXPO_PUBLIC_SERVER_URL;
    return url === undefined ? [] : [[profile, url] as const];
  });
  expect(named.length).toBeGreaterThan(0);
  expect(named.some(([profile]) => profile === "base")).toBe(true);
  for (const [profile, url] of named) {
    expect({ profile, url }).toEqual({ profile, url: SELF_HOST });
  }
});

test("the mobile readme names this fork's self-hosted deployment", () => {
  const readme = read("README.md");
  expect(readme).toContain(SELF_HOST);
  expect(readme).not.toContain("https://api.open.bot");
});
