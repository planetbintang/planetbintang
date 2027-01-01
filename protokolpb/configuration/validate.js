const SECRET=/token|secret|password|private.?key|api.?key/i;
export function validatePBConfig(c){
 const errors=[];
 if(!c||typeof c!=="object"||Array.isArray(c))return {valid:false,errors:["Konfigurasi harus berupa object."]};
 if(c.protocol!=="PB/1.0")errors.push("protocol harus PB/1.0.");
 if(!["development","staging","production"].includes(c.environment))errors.push("environment tidak dikenal.");
 if(c.planetbintang?.identity!=="PLANETBINTANG"||c.planetbintang?.systemRole!=="central"||c.planetbintang?.protocol!=="PB")errors.push("Identitas pusat PlanetBintang tidak valid.");
 if(c.routing?.scheme!=="pb"||typeof c.routing?.strict!=="boolean")errors.push("routing tidak valid.");
 const b=c.rootBus||{};
 if(b.enabled!==true||b.mode!=="internal-integration"||b.namespace!=="root"||b.entry!=="pb://root/")errors.push("Konfigurasi PB Root Bus tidak valid.");
 if(!Number.isInteger(b.maxPayloadBytes)||b.maxPayloadBytes<1024||b.maxPayloadBytes>10485760)errors.push("rootBus.maxPayloadBytes di luar batas.");
 if(!Number.isInteger(b.requestTimeoutMs)||b.requestTimeoutMs<100||b.requestTimeoutMs>120000)errors.push("rootBus.requestTimeoutMs di luar batas.");
 if(b.requireCapability!==true||b.denyUnknownRoutes!==true||b.preserveExternalSchemes!==true)errors.push("Kebijakan keamanan Root Bus tidak valid.");
 const t=c.runtime||{};
 if(!Number.isInteger(t.requestTimeoutMs)||t.requestTimeoutMs<100||t.requestTimeoutMs>120000)errors.push("requestTimeoutMs di luar batas.");
 if(!Number.isInteger(t.maxPayloadBytes)||t.maxPayloadBytes<1024||t.maxPayloadBytes>10485760)errors.push("maxPayloadBytes di luar batas.");
 if(typeof c.security?.requireAuthentication!=="boolean"||c.security?.allowWildcardOrigins!==false)errors.push("Kebijakan keamanan tidak valid.");
 if(c.observability?.includeSecrets!==false)errors.push("Log rahasia harus dinonaktifkan.");
 const scan=(v,p="config")=>{if(!v||typeof v!=="object")return;for(const [k,x] of Object.entries(v)){if(SECRET.test(k))errors.push("Kunci rahasia dilarang: "+p+"."+k);else scan(x,p+"."+k)}};
 scan(c);return {valid:errors.length===0,errors};
}
export function redaksiPB(v){if(Array.isArray(v))return v.map(redaksiPB);if(!v||typeof v!=="object")return v;return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,SECRET.test(k)?"[DIRAHASIAKAN]":redaksiPB(x)]))}
