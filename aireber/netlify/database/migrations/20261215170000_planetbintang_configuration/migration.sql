-- Extend the canonical version ledger created by the configuration-center migration.
-- Existing member/system configuration is stored in pb_member_configs and pb_system_configs.
ALTER TABLE "pb_config_versions" ADD COLUMN IF NOT EXISTS "tenant_id" integer;
--> statement-breakpoint
ALTER TABLE "pb_config_versions" ADD COLUMN IF NOT EXISTS "config_key" text NOT NULL DEFAULT 'default';
--> statement-breakpoint
ALTER TABLE "pb_config_versions" ADD COLUMN IF NOT EXISTS "summary" text;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "pb_config_versions_scope_tenant_key_version_idx" ON "pb_config_versions" ("scope","tenant_id","config_key","version");
