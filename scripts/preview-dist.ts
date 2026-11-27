// Serve o dist/ local para revisar o build (porta 4321 por padrão).
import { serve } from './serve.ts';

const port = Number(process.argv[2] ?? 4321);
await serve(new URL('../dist', import.meta.url).pathname, port);
console.log(`dist em http://127.0.0.1:${port}/`);
