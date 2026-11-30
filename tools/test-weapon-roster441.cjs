const assert=require('node:assert/strict');
const {run}=require('./support/runtime-harness.cjs');
const ids='mainmad mehugu nsonya erapabi shairaz phase kan herjang dazbin sherina tadta nanamnang raise ki sor jerry lete shello lime hapupu atsuteo kines ezrail deltroove terdion'.split(' ');
const checks=run(`(${JSON.stringify(ids)}).map(id=>{
 const ch=GAME_DATA.characters[id], svc=ModeGearPresentationService;
 const entity=()=>({id,character:ch,x:400,y:400,radius:20,alive:true,actionState:new Map(),statuses:new Map(),buffs:new Map()});
 const e=entity(), peer=entity(),cfg=ch.worldEffectModules.find(m=>m.renderType==='weaponImage');
 const d=svc.definition(e,cfg),a=ch.attacks.lmb,ex=AttackExecutionService.create(e,a,0);
 const rotating=['erapabi','shairaz','lete','shello'].includes(id);
 const stateKey=rotating?cfg.rotationStateKey:cfg.motionStateKey;
 const before=ModeStateService.state(e,stateKey);
 const hook=a.modules.find(m=>m.stateKey===stateKey)?.when;
 if(hook==='on-delivery')for(let i=0;i<5;i++)AttackModuleService.onDelivery(e,a,0,ex);
 else if(hook==='on-projectile-shot')AttackModuleService.onProjectileShot(e,a,0);
 else if(hook==='after-attack')AttackModuleService.afterAttack(e,a,0,ex);
 const now=performance.now(), at=now+cfg.motionMs*(cfg.motionKeyframes?.length ? .2 : .44);
 ModeStateService.applyRemote(peer,JSON.parse(JSON.stringify(ModeStateService.serialize(e,now))),now);
 const calls=[],ctx=new Proxy({}, {get:(o,k)=>o[k]??((...args)=>calls.push(args)),set:(o,k,v)=>(o[k]=v,true)});
 const drawn=svc.drawImage(ctx,e,cfg,1,at);
 return {id,style:cfg.style,outline:JSON.stringify(d.paths[0]),parts:d.paths.length,before,hook,
   turns:ModeStateService.state(e,stateKey)?.turns,drawn,finite:calls.every(args=>args.every(Number.isFinite)),
   pose:rotating?svc.rotation(e,cfg,cfg.rotationMs,at):svc.weaponPose(e,cfg,at).pulse,peer:rotating?svc.rotation(peer,cfg,cfg.rotationMs,at):svc.weaponPose(peer,cfg,at).pulse};
})`);
for(const x of checks){
 assert.equal(x.before,null,x.id);assert.ok(x.parts>=1,x.id);assert.ok(x.hook,x.id);
 assert.equal(x.turns,1,x.id);assert.ok(x.drawn&&x.finite,x.id);
 assert.ok(Math.abs(x.pose)>.5,x.id);assert.equal(x.peer,x.pose,x.id);
}
assert.equal(new Set(checks.map(x=>x.style)).size,25);
assert.equal(new Set(checks.map(x=>x.outline)).size,25);
console.log('PASS 25 unique outlines, common canvas drawing, actual delivery modules and remote motion snapshots');
const states=run(`(()=>{
 const svc=ModeGearPresentationService,make=id=>({id,character:GAME_DATA.characters[id],radius:20,alive:true,actionState:new Map(),statuses:new Map(),buffs:new Map()});
 const count=e=>svc.sampleWeapons(e,1,performance.now()).images.length;
 const carrier=make('herjang'),cfg=carrier.character.summons.cannon.worldEffectModules[0];
 const state=SummonDeployService.state(carrier,'cannon',true);
 state.active=true;state.carrying=false;
 const ground=count(carrier),groundSummon=svc.matches(carrier,cfg.conditions,performance.now());
 state.carrying=true;
 const pickedUp=count(carrier),carriedSummon=svc.matches(carrier,cfg.conditions,performance.now());
 const p=make('erapabi'),pCfg=p.character.worldEffectModules[0];
 const idle=svc.activeColor(p,pCfg,performance.now());
 p.actionState.set('erapabi-mega-laser',{});
 const channel=svc.activeColor(p,pCfg,performance.now());
 const shield=make('shello'),sCfg=shield.character.worldEffectModules[0];
 shield.counterReadyUntil=performance.now()+1000;shield._counterSingleKind='parry';
 ModeStateService.toggle(shield,{stateKey:'shello-guard-flash',values:['a','b']});
 return {ground,groundSummon,pickedUp,carriedSummon,idle,channel,parry:svc.activeColor(shield,sCfg,performance.now())};
})()`);
assert.deepEqual({...states},{ground:1,groundSummon:true,pickedUp:1,carriedSummon:false,idle:null,channel:null,parry:'#ffad67'});
console.log('PASS deployed cannon, active channel and parry conditions');
const mechanics=run(`(()=>{
 const make=id=>({id,kind:'player',character:GAME_DATA.characters[id],radius:20,x:400,y:400,alive:true,stamina:1000,maxStamina:1000,actionState:new Map(),statuses:new Map(),buffs:new Map(),cooldowns:new Map()});
 const e=make('ruli'),a=e.character.abilities.rmb;
 const click=d=>{
   // Use the same ability-module dispatch as live pointer input.
   const trigger={...a.trigger,modules:a.trigger.modules.slice(0,2)};
   AbilityModuleService.run({source:e,ability:a,trigger,targetPoint:{x:e.x+d,y:e.y},now:performance.now()});
   return ProgressStateService.state(e,'ruli-range-stage')?.value??e.character.rulerPresentation.minStage;
 };
 const lengths=[click(220),click(221),click(219),click(220),...Array.from({length:10},()=>click(250))];
 const l=make('lian'),spec=l.character.attacks.lmb.modules.find(m=>m.type==='attack.guard');
 const g={source:l,spec,handledBlockGroups:new Set(),expiresAt:1180};
 AttackGuardService.registerBlockOccurrence(g,'one',1060);const expiry1=g.expiresAt;
 AttackGuardService.registerBlockOccurrence(g,'two',1100);const expiry2=g.expiresAt;
 AttackGuardService.registerBlockOccurrence(g,'two',1130);const duplicate=g.expiresAt;
 const n=make('erapabi'),cfg=n.character.worldEffectModules[0],attack=n.character.attacks.lmb;
 const ex=AttackExecutionService.create(n,attack,0);
 AttackModuleService.onDelivery(n,attack,0,ex);AttackModuleService.onDelivery(n,attack,0,ex);
 const shots=ModeStateService.state(n,cfg.rotationStateKey).turns;
 return {lengths,expiry1,expiry2,duplicate,shots,rangeMax:e.character.rulerPresentation.maxStage};
})()`);
assert.deepEqual(Array.from(mechanics.lengths.slice(0,4)),[1,2,1,1]);
assert.equal(mechanics.lengths.at(-1),mechanics.rangeMax);
assert.deepEqual([mechanics.expiry1,mechanics.expiry2,mechanics.duplicate],[1240,1280,1280]);
assert.equal(mechanics.shots,1);
console.log('PASS Ruli 220px boundary/clamps, Lian refresh without stacking, Pabi spin once per volley');
