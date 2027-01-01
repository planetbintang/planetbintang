import crypto from "node:crypto";
import pg from "pg";
const {Pool}=pg;
const {DATABASE_URL,PB_PASSWORD_SALT,PB_SESSION_SECRET,PB_TENANT_NAME="PlanetBintang"}=process.env;
const email=String(process.env.PB_ADMIN_EMAIL||"").trim().toLowerCase(),password=String(process.env.PB_ADMIN_PASSWORD||"");
if(!DATABASE_URL||!PB_SESSION_SECRET||PB_SESSION_SECRET.length<32||!PB_PASSWORD_SALT||PB_PASSWORD_SALT.length<32||!email||password.length<14)throw Error("Set DATABASE_URL, PB_SESSION_SECRET, PB_PASSWORD_SALT, PB_ADMIN_EMAIL and PB_ADMIN_PASSWORD (minimum 14 chars).");
const pool=new Pool({connectionString:DATABASE_URL,ssl:process.env.PGSSL==="disable"?false:{rejectUnauthorized:true}});
try{
 const tenant=await pool.query("insert into pb_tenants(name) values($1) returning id",[PB_TENANT_NAME]);
 const passwordHash=crypto.scryptSync(password,PB_PASSWORD_SALT,64).toString("hex");
 await pool.query("insert into pb_members(tenant_id,email,password_hash,role) values($1,$2,$3,'admin')",[tenant.rows[0].id,email,passwordHash]);
 console.log("Provisioned tenant and initial admin:",tenant.rows[0].id,email);
}finally{await pool.end()}
