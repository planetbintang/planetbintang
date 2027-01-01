import assert from "node:assert/strict";
import {resolvePBURI,isPBURI} from "../runtime/router.js";
import {validatePBConfig,redaksiPB} from "../configuration/validate.js";
const reg={pbRoutes:{PUTIHBIRU:{enabled:true,type:"internal",pathPrefix:"./"},pages:{enabled:true,type:"web",baseUrl:"https://planetbintang.github.io/.L/"},mati:{enabled:false,type:"internal",pathPrefix:"./"}}};
const baseUrl="https://planetbintang.github.io/.L/protokolpb/";
assert.equal(resolvePBURI("pb://PUTIHBIRU/",reg,{baseUrl}).ok,true);
assert.equal(resolvePBURI("pb://pages/galeri/",reg,{baseUrl}).target,"https://planetbintang.github.io/.L/galeri/");
assert.equal(resolvePBURI("pb://tidakada/",reg,{baseUrl}).code,"PB_NAMESPACE_UNKNOWN");
assert.equal(resolvePBURI("pb://mati/",reg,{baseUrl}).code,"PB_ROUTE_DISABLED");
assert.equal(resolvePBURI("pb://pages/%2e%2e/private",reg,{baseUrl}).ok,false);
assert.equal(resolvePBURI("javascript:alert(1)",reg,{baseUrl}).ok,false);
const services={services:[{namespace:"pages",type:"web",baseUrl:"https://planetbintang.github.io/.L/",enabled:true}]};
assert.equal(resolvePBURI("pb://pages/perpustakaan/",services,{baseUrl}).target,"https://planetbintang.github.io/.L/perpustakaan/");
assert.equal(isPBURI("pb://PUTIHBIRU/"),true);
const cfg={protocol:"PB/1.0",environment:"production",routing:{scheme:"pb",strict:true},runtime:{requestTimeoutMs:15000,maxPayloadBytes:1048576},security:{requireAuthentication:true,allowWildcardOrigins:false},observability:{structuredLogs:true,includeSecrets:false}};
assert.equal(validatePBConfig(cfg).valid,true);
assert.equal(validatePBConfig({...cfg,runtime:{...cfg.runtime,requestTimeoutMs:1}}).valid,false);
assert.equal(redaksiPB({accessToken:"hidden"}).accessToken,"[DIRAHASIAKAN]");
console.log("PB/1.0 SELFTEST: 11 pemeriksaan lulus.");

import { PBRantai } from "../engine/pipeline.js";
import { buatPemeriksaanPB } from "../runtime/health.js";
import { temukanLayananPB } from "../registry/discovery.js";

const pipeline = new PBRantai();
const order = [];
pipeline.gunakan(async (ctx, next) => { order.push("awal"); return next({ ...ctx, siap: true }); }, { nama: "awal" });
pipeline.gunakan(async (ctx, next) => { assert.equal(ctx.siap, true); order.push("tengah"); return next(); }, { nama: "tengah" });
const pipelineResult = await pipeline.jalankan({}, async ctx => { order.push("akhir"); return ctx.siap; });
assert.equal(pipelineResult.ok, true);
assert.equal(pipelineResult.data, true);
assert.deepEqual(order, ["awal", "tengah", "akhir"]);
assert.equal(pipeline.daftar().length, 2);

const discovery = temukanLayananPB({ protocol: "PB/1.0", services: [
  { id: "a", namespace: "pages", type: "web", enabled: true, capabilities: ["navigate"] },
  { id: "b", namespace: "PAGES", type: "web", enabled: true, capabilities: ["admin"] },
  { id: "c", namespace: "mati", type: "internal", enabled: false, capabilities: [] }
] }, { capability: "navigate" });
assert.equal(discovery.ok, true);
assert.equal(discovery.count, 1);
assert.equal(discovery.services[0].namespace, "pages");

const fakeDispatcher = { list: () => ["sample.run"] };
const fakeExecutor = { status: { closed: false, active: 0, queued: 0, concurrency: 4, completed: 2, rejected: 0 } };
const fakeRegistry = { daftarSemua: () => [{ id: "sample", state: "active" }] };
const health = buatPemeriksaanPB({ dispatcher: fakeDispatcher, executor: fakeExecutor, registry: fakeRegistry, config: cfg });
assert.equal(health.liveness().live, true);
assert.equal(health.readiness().ready, true);
console.log("PB/1.0 EXTENSION SELFTEST: pipeline, discovery, health lulus.");
