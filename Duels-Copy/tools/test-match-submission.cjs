const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 let ready=false,refreshes=[],timers=[],calls=[],active=0,maxActive=0;
 const c={AccountState:{current:{accountId:'account'}},DuelsFirebase:{currentUser:()=>({uid:'uid',getIdToken:async force=>{refreshes.push(force);return'token'}})},DUELS3_CONFIG:{accountApiBase:'https://example.invalid'},AbortController,setTimeout:(fn,ms)=>{if(ms!==25000)timers.push(fn);return 1},clearTimeout:()=>{},fetch:async(url,options)=>{active++;maxActive=Math.max(maxActive,active);await Promise.resolve();const data=JSON.parse(options.body);const id=data.submission.settlementId;calls.push(id);active--;return{ok:true,status:200,json:async()=>id==='match:1'&&!ready?{ok:true,finalized:false}:{ok:true,finalized:true,progress:{characterRecords:{a:100}},result:{characterId:'a'}}}}};
 vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/core/MatchResultSubmissionService.js'),'utf8')+'\nthis.s=MatchResultSubmissionService;',c);
 const flush=()=>new Promise(resolve=>setImmediate(resolve));
 const one=c.s.submitRound({}, {settlementId:'match:1'});await flush();assert.deepEqual(calls,['match:1']);assert.equal(timers.length,1);
 const duplicate=c.s.submitRound({}, {settlementId:'match:1'});
 const two=c.s.submitRound({}, {settlementId:'match:2'});await flush();const result=await two;assert.equal(result.finalized,true);assert.deepEqual(calls,['match:1','match:2']);assert.equal(maxActive,1);
 ready=true;timers.shift()();await flush();assert.equal((await one).finalized,true);assert.equal((await duplicate).finalized,true);assert.deepEqual(calls,['match:1','match:2','match:1']);assert.equal(c.s.settlements.size,0);assert.equal(c.s.queues.size,0);
 console.log('PASS unresolved first round does not block next submission; request serialization; duplicate id; retries preserve snapshot; queue cleanup');
})().catch(e=>{console.error(e);process.exitCode=1});

(async()=>{
 let clock=0,active=0,maxActive=0;
 const calls=[],timers=[];
 const c={console:{warn(){}},Date:{now:()=>clock,parse:Date.parse},AccountState:{current:{accountId:'account'}},
   DuelsFirebase:{currentUser:()=>({uid:'uid',getIdToken:async()=> 'token'})},
   DUELS3_CONFIG:{accountApiBase:'https://example.invalid'},AbortController,
   setTimeout:(fn,ms)=>{if(ms!==25000)timers.push({fn,at:clock+ms});return 1},clearTimeout(){},
   fetch:async(_url,opts)=>{
     active++;maxActive=Math.max(maxActive,active);await Promise.resolve();
     calls.push({at:clock,id:JSON.parse(opts.body).submission.settlementId});active--;
     const limited=calls.length===1;
     return {ok:false,status:limited?429:500,headers:{get:()=>limited?'12':null},json:async()=>({})};
   }};
 vm.createContext(c);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/core/MatchResultSubmissionService.js'),'utf8')+'\nthis.s=MatchResultSubmissionService;',c);
 const jobs=['m:1','m:2','m:3'].map(settlementId=>c.s.submitRound({}, {settlementId}).catch(e=>e.code));
 const flush=()=>new Promise(resolve=>setImmediate(resolve));await flush();
 for(let count=0;timers.length&&count<100;count++){
   timers.sort((a,b)=>a.at-b.at);
   const timer=timers.shift();clock=timer.at;timer.fn();await flush();
 }
 assert.equal(c.s.settlements.size,0);
 assert.deepEqual(await Promise.all(jobs),Array(3).fill('settlement-unconfirmed'));
 assert.equal(maxActive,1);
 assert.equal(calls.length,27);
 assert.ok(calls[1].at>=12000);
 for(let i=1;i<calls.length;i++)assert.ok(calls[i].at>calls[i-1].at);
 console.log('PASS 429 Retry-After shared across rounds, repeated 500 backs off and stops after nine attempts per round');
})().catch(e=>{console.error(e);process.exitCode=1});
