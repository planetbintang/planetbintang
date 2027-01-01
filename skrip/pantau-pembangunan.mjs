import fs from "node:fs/promises";

const owner = process.env.GITHUB_OWNER || "planetbintang";
const token = process.env.GITHUB_TOKEN || "";
const headers = {
  "Accept": "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(token ? { "Authorization": `Bearer ${token}` } : {})
};
const base = "https://api.github.com";
const now = new Date().toISOString();

async function api(path) {
  let last;
  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetch(`${base}${path}`, { headers });
    if (response.ok) return response.json();
    const body = await response.text();
    last = new Error(`GitHub API ${response.status} ${path}: ${body.slice(0, 240)}`);
    if (![403, 429, 500, 502, 503].includes(response.status)) break;
    const wait = Math.min(15000, 1000 * (attempt + 1));
    await new Promise(resolve => setTimeout(resolve, wait));
  }
  throw last;
}

async function pool(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      try { out[i] = await fn(items[i]); }
      catch (error) { out[i] = { error: String(error) }; }
    }
  }));
  return out;
}

const repos = [];
for (let page = 1; page <= 10; page++) {
  const batch = await api(`/users/${owner}/repos?type=all&per_page=100&page=${page}`);
  repos.push(...batch);
  if (batch.length < 100) break;
}

const scans = await pool(repos, 4, async repo => {
  const branch = repo.default_branch;
  if (!branch) return { repository: repo.full_name, status: "no-default-branch" };
  const tree = await api(`/repos/${owner}/${repo.name}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
  const entries = tree.tree || [];
  const files = entries.filter(x => x.type === "blob");
  const dirs = entries.filter(x => x.type === "tree");
  const catalogFiles = files.filter(x => /catalog|katalog|registry|manifest|index|daftar/i.test(x.path));
  const moduleFiles = files.filter(x => /module|modul|feature|fitur|system|sistem/i.test(x.path));
  const workflowFiles = files.filter(x => x.path.startsWith(".github/workflows/"));
  const sourceFiles = files.filter(x => /\.(html?|css|mjs|cjs|jsx?|tsx?|py|php|ya?ml|json|sql)$/i.test(x.path));
  return {
    repository: repo.full_name,
    branch,
    visibility: repo.private ? "private" : "public",
    status: tree.truncated ? "partial" : "scanned",
    files: files.length,
    directories: dirs.length,
    catalog_files: catalogFiles.length,
    module_related_files: moduleFiles.length,
    workflow_files: workflowFiles.length,
    source_files: sourceFiles.length,
    tree_truncated: Boolean(tree.truncated),
    last_push: repo.pushed_at || null,
    url: repo.html_url
  };
});

const accessible = scans.filter(x => !x.error && x.status !== "no-default-branch");
const failed = scans.filter(x => x.error);
const sum = key => accessible.reduce((n, x) => n + (x[key] || 0), 0);
const snapshot = {
  timestamp: now,
  owner,
  scope: "repositories visible through GitHub public API; inaccessible repositories are reported separately",
  repository_count: repos.length,
  scanned_repositories: accessible.length,
  failed_repositories: failed.length,
  partial_repositories: accessible.filter(x => x.status === "partial").length,
  totals: {
    files: sum("files"),
    directories: sum("directories"),
    catalog_files: sum("catalog_files"),
    module_related_files: sum("module_related_files"),
    workflow_files: sum("workflow_files"),
    source_files: sum("source_files")
  },
  repositories: scans.map((x, i) => x.error ? {
    repository: repos[i]?.full_name || "unknown",
    status: "inaccessible",
    error: x.error.slice(0, 300)
  } : x)
};

await fs.mkdir("data/pembangunan", { recursive: true });
await fs.writeFile("data/pembangunan/terakhir.json", JSON.stringify(snapshot, null, 2) + "\n");
const historyPath = "data/pembangunan/riwayat.jsonl";
let previous = "";
try { previous = await fs.readFile(historyPath, "utf8"); } catch {}
const lines = previous.split("\n").filter(Boolean);
lines.push(JSON.stringify({
  timestamp: snapshot.timestamp,
  repository_count: snapshot.repository_count,
  scanned_repositories: snapshot.scanned_repositories,
  failed_repositories: snapshot.failed_repositories,
  partial_repositories: snapshot.partial_repositories,
  ...snapshot.totals
}));
await fs.writeFile(historyPath, lines.slice(-5000).join("\n") + "\n");
console.log(JSON.stringify({
  timestamp: snapshot.timestamp,
  repositories: snapshot.repository_count,
  scanned: snapshot.scanned_repositories,
  failed: snapshot.failed_repositories,
  totals: snapshot.totals
}, null, 2));
