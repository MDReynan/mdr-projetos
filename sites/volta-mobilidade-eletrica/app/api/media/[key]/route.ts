import {env} from 'cloudflare:workers';
export async function GET(req:Request,{params}: {params:Promise<{key:string}>}){const {key}=await params;const obj=await env.BUCKET!.get(key);if(!obj)return new Response('Não encontrado',{status:404});return new Response(obj.body,{headers:{'content-type':obj.httpMetadata?.contentType||'image/jpeg','cache-control':'public,max-age=31536000,immutable'}});}
