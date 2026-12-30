import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { validateRelease } from "../scripts/validate-release.mjs";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test("the release package passes deterministic validation", async () => {
  assert.deepEqual(await validateRelease(), []);
});

test("the MCP connection uses hosted OAuth without a bundled credential", async () => {
  const config = JSON.parse(await readFile(path.join(ROOT, ".mcp.json"), "utf8"));
  assert.deepEqual(config, {
    mcpServers: {
      "humanizer-pro": {
        type: "http",
        url: "https://texthumanizer.pro/mcp"
      }
    }
  });
});

test("the portable manifest mirrors the Codex manifest", async () => {
  const portable = JSON.parse(await readFile(path.join(ROOT, "plugin.json"), "utf8"));
  const codex = JSON.parse(await readFile(path.join(ROOT, ".codex-plugin/plugin.json"), "utf8"));
  for (const field of ["name", "version", "description", "author", "homepage", "repository", "license"]) {
    assert.deepEqual(portable[field], codex[field], field);
  }
  assert.deepEqual(portable.extensions["com.openai"].interface, codex.interface);
});

test("the portable MCP configuration uses hosted OAuth without a bundled credential", async () => {
  const config = JSON.parse(await readFile(path.join(ROOT, "mcp.json"), "utf8"));
  assert.deepEqual(config.mcpServers, {
    "humanizer-pro": {
      type: "streamable-http",
      url: "https://texthumanizer.pro/mcp"
    }
  });
});

test("the skill protects billable rewrite calls", async () => {
  const skill = await readFile(path.join(ROOT, "skills/humanize-text/SKILL.md"), "utf8");
  assert.match(skill, /more than 500 words/u);
  assert.match(skill, /exactly once/u);
  assert.match(skill, /Never split, batch, retry, or reprocess/u);
  assert.match(skill, /Do not promise/u);
});

test("the public package exposes the non-commerce three-tool surface", async () => {
  const skill = await readFile(path.join(ROOT, "skills/humanize-text/SKILL.md"), "utf8");
  const manifest = await readFile(path.join(ROOT, ".codex-plugin/plugin.json"), "utf8");
  const submission = await readFile(path.join(ROOT, "SUBMISSION_PACKET.md"), "utf8");
  const text = `${skill}\n${manifest}\n${submission}`;

  assert.doesNotMatch(text, /get_subscription_plans|view available plans|pricing/u);
  assert.match(submission, /does not display subscription offers or initiate purchases/u);
});

test("the Claude directory edition documents support and describes the style editor", async () => {
  const read = (file) => readFile(path.join(ROOT, "claude-directory", file), "utf8");
  const readme = await read("README.md");
  assert.match(readme, /## Troubleshooting/u);
  assert.match(readme, /style edit that removes stock AI phrasing/u);
  assert.match(readme, /Rephrasy/u);
  assert.match(readme, /rephrasy\.ai/u);
  assert.match(await read("PRIVACY.md"), /processed by Rephrasy/u);
  assert.match(readme, /https:\/\/texthumanizer\.pro\/mcp/u);
  for (const term of [/Everyday/u, /Formal/u, /SEO/u]) assert.match(readme, term);
  const skill = await read("skills/humanize-text/SKILL.md");
  assert.match(skill, /^description: .*Use when/mu);
  const privacy = await read("PRIVACY.md");
  assert.match(privacy, /https:\/\/texthumanizer\.pro\/privacy/u);
  // The Claude directory refused detector, AI-score and coursework claims (December 2026), so the edition must not make them.
  const banned = /detector|zerogpt|gptzero|turnitin|originality|copyleaks|winston|sapling|scan_ai_detection|ai[ -]score|ai[ -]detection|ai-like|bypass|undetectable|stealth|academic|school|student|coursework|essay/iu;
  for (const file of ["README.md", "PRIVACY.md", "skills/humanize-text/SKILL.md", ".claude-plugin/plugin.json", ".mcp.json"]) {
    assert.doesNotMatch(await read(file), banned, file);
  }
});

test("the Claude directory MCP config matches the manifest server address", async () => {
  const config = JSON.parse(await readFile(path.join(ROOT, "claude-directory/.mcp.json"), "utf8"));
  const manifest = JSON.parse(await readFile(path.join(ROOT, "claude-directory/.claude-plugin/plugin.json"), "utf8"));
  assert.deepEqual(config, {
    mcpServers: {
      "humanizer-pro": {
        type: "http",
        url: "https://texthumanizer.pro/mcp"
      }
    }
  });
  assert.deepEqual(config.mcpServers, manifest.mcpServers);
});

test("the Claude directory manifest is version 1.2.7 on the hosted MCP URL", async () => {
  const manifest = JSON.parse(await readFile(path.join(ROOT, "claude-directory/.claude-plugin/plugin.json"), "utf8"));
  assert.equal(manifest.version, "1.2.7");
  assert.deepEqual(manifest.mcpServers, {
    "humanizer-pro": {
      type: "http",
      url: "https://texthumanizer.pro/mcp"
    }
  });
});
