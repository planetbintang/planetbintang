"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const registry = JSON.parse(fs.readFileSync(path.join(__dirname, "registry.json"), "utf8"));
const source = fs.readFileSync(path.join(__dirname, "router.js"), "utf8");
const sandbox = {
  URL,
  Set,
  Number,
  String,
  RegExp,
  Error,
  location: {
    pathname: "/.L/routing/index.html",
    origin: "https://planetbintang.github.io"
  }
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: "router.js" });
const router = sandbox.PlanetBintangRouter;

test("PB namespace lookup is case-insensitive", () => {
  const result = router.resolve("PB://PUTIHBIRU/galeri/001", registry);
  assert.equal(result.matched, true);
  assert.equal(result.namespace, "putihbiru");
  assert.equal(result.target, "https://planetbintang.github.io/.L/galeri/001");
});

test("registered internal namespace resolves within .L", () => {
  const result = router.resolve("pb://routing/", registry);
  assert.equal(result.matched, true);
  assert.equal(result.target, "https://planetbintang.github.io/.L/routing/");
});

test("unknown namespace is rejected without guessing a destination", () => {
  const result = router.resolve("pb://not-registered/", registry);
  assert.equal(result.matched, false);
});

test("internal path traversal outside .L is blocked", () => {
  assert.throws(() => router.resolve("pb://system/../../outside", registry), /keluar dari ruang aplikasi/);
});

test("registered HTTPS route resolves through the allowlist", () => {
  const result = router.resolve("https://planetbintang.github.io/.L/protocol/", registry);
  assert.equal(result.matched, true);
  assert.equal(result.id, "pages-https");
  assert.equal(result.target, "https://planetbintang.github.io/.L/protocol/");
});

test("URL credentials are rejected", () => {
  assert.throws(() => router.resolve("https://user:pass@example.com/", registry), /Kredensial URL ditolak/);
});

test("separate schemes are not silently translated into PB", () => {
  const result = router.resolve("smb://files.example/share", registry);
  assert.equal(result.matched, false);
  assert.equal(result.kind, "separate-scheme");
});

test("untrusted executable schemes are rejected", () => {
  const result = router.resolve("javascript:alert(1)", registry);
  assert.equal(result.matched, false);
  assert.equal(result.kind, "unsupported-scheme");
});
