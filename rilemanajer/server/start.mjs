import { createRilemanajerServer } from './http-api.mjs';
const host=process.env.RILEMANAJER_HOST||'127.0.0.1';
const port=Number(process.env.RILEMANAJER_PORT||8787);
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('RILEMANAJER_PORT tidak valid.');
const server=createRilemanajerServer();
server.listen(port,host,()=>process.stdout.write(`RILEMANAJER API aktif pada http://${host}:${port}/api/rilemanajer/v1\n`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
