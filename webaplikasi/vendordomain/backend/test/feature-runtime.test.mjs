import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(backendRoot, '..', '..');

test('Feature runtime uses account API configuration and authenticated tenant-scoped system records', async () => {
  const runtime = await readFile(path.join(repoRoot, 'vendordomain/features/feature-runtime.js'), 'utf8');
  const api = await readFile(path.join(backendRoot, 'api/hosting/[...route].mjs'), 'utf8');
  assert.match(runtime, /localStorage\.getItem\('vd-portal-api'\)/);
  assert.match(runtime, /sessionStorage\.getItem\('vd-account-session'\)/);
  assert.match(runtime, /headers\.authorization='Bearer '\+token/);
  assert.match(runtime, /function workspaceEndpoint\(f,id=''\)\{return '\/systems\/'/);
  assert.match(runtime, /method:'PUT'/);
  assert.match(runtime, /method:'DELETE'/);
  assert.match(runtime, /method:'POST'/);
  assert.doesNotMatch(runtime, /request\('\/api\/records'/);
  assert.match(api, /route\.match\(\/\^systems/);
  assert.match(api, /WHERE tenant_id=\$1 AND feature_code=\$2/);
  assert.match(api, /requireRole\(auth\)/);
  assert.match(api, /system\.record\.create/);
  assert.match(api, /system\.record\.update/);
  assert.match(api, /system\.record\.delete/);
});
