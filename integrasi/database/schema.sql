CREATE TABLE IF NOT EXISTS integration_projects (id TEXT PRIMARY KEY, name TEXT NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS integration_runs (id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES integration_projects(id), module TEXT NOT NULL, status TEXT NOT NULL, started_at TEXT, finished_at TEXT, summary TEXT);
CREATE INDEX IF NOT EXISTS idx_runs_project_created ON integration_runs(project_id, started_at);
CREATE TABLE IF NOT EXISTS integration_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, run_id TEXT, actor TEXT NOT NULL, action TEXT NOT NULL, target TEXT, created_at TEXT NOT NULL, outcome TEXT NOT NULL);
