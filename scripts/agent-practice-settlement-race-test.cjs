'use strict';
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),assert=require('node:assert/strict');
const ts=require('../backend/node_modules/typescript');
function load(file,dependencies={}){const full=path.resolve(__dirname,'..',file),m=new Module(full,module);m.filename=full;m.paths=Module._nodeModulePaths(path.dirname(full));const req=m.require.bind(m);m.require=name=>dependencies[name]??req(name);let text=fs.readFileSync(full,'utf8').replaceAll('import.meta.env',JSON.stringify({DEV:false,VITE_API_BASE_URL:'http://127.0.0.1:3105'}));m._compile(ts.transpileModule(text,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2021}}).outputText,full);return m.exports;}
async function main(){
 const previous={window:global.window,fetch:global.fetch},storage=new Map([['moodlelike.accessToken','local-user-a']]);global.window={localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},dispatchEvent:()=>{}};
 const pending=[];global.fetch=(url,options)=>{assert.equal(Object.hasOwn(options,'coalesceInFlight'),false,'An internal request option must not leak into fetch.');return new Promise(resolve=>pending.push({url,options,resolve}));};
 try{
  const request=load('frontend/src/lib/request.ts'),api=load('frontend/src/lib/api-agent.ts',{'./request':request});
  const response=(status,payload)=>({ok:status>=200&&status<300,status,json:async()=>payload});
  const a=api.settleAgentPractice(25),b=api.settleAgentPractice('25');assert.equal(pending.length,1,'Report auto-settlement and Continue must share one request.');pending[0].resolve(response(201,{roundId:25,decision:'completed'}));assert.deepEqual(await a,await b);
  const again=api.settleAgentPractice(25);assert.equal(pending.length,2,'Completed results must not be permanently cached.');pending[1].resolve(response(201,{roundId:25,decision:'completed'}));await again;
  const c=api.settleAgentPractice(26);assert.equal(pending.length,3);storage.set('moodlelike.accessToken','local-user-b');const d=api.settleAgentPractice(26);assert.equal(pending.length,4,'Requests for different accounts must stay separate.');pending[2].resolve(response(201,{owner:'a'}));pending[3].resolve(response(201,{owner:'b'}));assert.notDeepEqual(await c,await d);
  const e=api.settleAgentPractice(27),f=api.settleAgentPractice(27);assert.equal(pending.length,5);pending[4].resolve(response(409,{code:'AGENT_TASK_SETTLEMENT_IN_PROGRESS',message:'Busy'}));assert.ok((await Promise.allSettled([e,f])).every(r=>r.status==='rejected'));
  const retry=api.settleAgentPractice(27);assert.equal(pending.length,6,'A failed shared request must be removable and retryable.');pending[5].resolve(response(201,{roundId:27}));await retry;
  const write1=request.requestJson('/ordinary-write',{method:'POST',withAuth:true}),write2=request.requestJson('/ordinary-write',{method:'POST',withAuth:true});assert.equal(pending.length,8,'Ordinary writes must not become coalesced.');pending[6].resolve(response(201,{}));pending[7].resolve(response(201,{}));await Promise.all([write1,write2]);
  const roundA=api.settleAgentPractice(28),roundB=api.settleAgentPractice(29);assert.equal(pending.length,10,'Different rounds of the same account must stay separate.');pending[8].resolve(response(201,{roundId:28}));pending[9].resolve(response(201,{roundId:29}));assert.notDeepEqual(await roundA,await roundB);
  const bodyA=request.requestJson('/body-write',{method:'POST',withAuth:true,coalesceInFlight:true,body:'{}'}),bodyB=request.requestJson('/body-write',{method:'POST',withAuth:true,coalesceInFlight:true,body:'{}'});assert.equal(pending.length,12,'Body-bearing writes cannot opt into settlement coalescing.');pending[10].resolve(response(201,{}));pending[11].resolve(response(201,{}));await Promise.all([bodyA,bodyB]);
  console.log('PASS auto/manual settlement coalescing, account and round isolation, success/failure cleanup, and unchanged ordinary POST behavior.');
 }finally{global.window=previous.window;global.fetch=previous.fetch;}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
