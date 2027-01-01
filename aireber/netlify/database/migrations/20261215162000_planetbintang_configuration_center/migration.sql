CREATE TABLE IF NOT EXISTS "pb_system_configs" (
  "id" serial PRIMARY KEY,
  "config_key" text NOT NULL UNIQUE,
  "config" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "version" integer NOT NULL DEFAULT 1,
  "updated_by" integer REFERENCES "aireber_users"("id"),
  "updated_at" timestamp NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pb_member_configs" (
  "id" serial PRIMARY KEY,
  "user_id" integer NOT NULL UNIQUE REFERENCES "aireber_users"("id"),
  "config" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "version" integer NOT NULL DEFAULT 1,
  "updated_at" timestamp NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pb_service_registry" (
  "id" serial PRIMARY KEY,
  "service_key" text NOT NULL UNIQUE,
  "name" text NOT NULL,
  "category" text NOT NULL DEFAULT 'platform',
  "path" text NOT NULL,
  "description" text,
  "status" text NOT NULL DEFAULT 'registered',
  "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "discovered_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "pb_service_registry_category_idx" ON "pb_service_registry" ("category");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pb_config_versions" (
  "id" serial PRIMARY KEY,
  "scope" text NOT NULL,
  "owner_id" integer REFERENCES "aireber_users"("id"),
  "version" integer NOT NULL,
  "snapshot" jsonb NOT NULL,
  "actor_id" integer REFERENCES "aireber_users"("id"),
  "reason" text,
  "created_at" timestamp NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "pb_config_versions_scope_owner_version_idx" ON "pb_config_versions" ("scope", "owner_id", "version");
--> statement-breakpoint
INSERT INTO "pb_system_configs" ("config_key", "config", "version")
VALUES ('global', '{"brand":"PlanetBintang","locale":"id-ID","timezone":"Asia/Jakarta","theme":"white-blue","features":{},"policies":{}}'::jsonb, 1)
ON CONFLICT ("config_key") DO NOTHING;
