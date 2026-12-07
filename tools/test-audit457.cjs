const assert=require('node:assert/strict');
const hpath=require.resolve('./support/runtime-harness.cjs');
function client(pid,character='runef'){
  delete require.cache[hpath];
  const h=require(hpath);
  const deadlines=new Map();
  let timer=0;
  h.c.setTimeout=(callback,ms)=>{if(ms!==100)return 0;deadlines.set(++timer,callback);return timer;};
  h.c.clearTimeout=id=>deadlines.delete(id);
  h.settle=()=>{for(const [id,callback] of deadlines){deadlines.delete(id);callback();}};
  h.run(`Training.selectedCharacterId='${character}';Training.start();EntityService.clear();Training.remotePlayers=new Map();
    Training.sessionMode='online';OnlineDuelService.active=true;OnlineDuelService.localPid='${pid}';
    OnlineDuelService.roundToken=1;OnlineDuelService.remotePids=['P1','P2','P3'].filter(id=>id!=='${pid}');
    RoomService.localPid='${pid}';globalThis.sent=[];RoomService.sendGameplay=p=>{sent.push(p);return true};
    for(const [id,x,y] of [['P1',400,500],['P2',895,500],['P3',1100,545]]){
      const char=GAME_DATA.characters[id==='P1'?'${character}':'lian'];
      const e=EntityService.create({id:'net:'+id,kind:'player',character:char,teamId:id==='P1'||('${character}'==='bell'&&id==='P2')?'a':'b',simulationAuthorityPid:id,x,y,radius:20,maxHealth:1000,stamina:2000,maxStamina:2000,baseDamage:100,speed:4});
      e.character=char;if(id==='${pid}')Training.player=e;else Training.remotePlayers.set(id,e);
    }
    var source=EntityService.items.get('net:P1'),guard=EntityService.items.get('net:P2'),target=EntityService.items.get('net:P3');
    DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];`);
  h.packet=(kind)=>JSON.parse(h.run('JSON.stringify(sent.find(x=>x.type==='+JSON.stringify(kind)+')||null)'));
  h.receive=(sender,packet)=>{assert.ok(packet);h.c.packet=packet;return h.run('OnlineDuelService.receive('+JSON.stringify(sender)+',packet)');};
  return h;
}
const advance='for(let i=0;i<150;i++)ProjectileService.update(1)';
const health=h=>h.run('target.health');

{
  const victim=client('P2','levina');
  const owner=client('P1','levina');
  const key='levina-spear';
  assert.equal(victim.receive('P1',{type:'duel-action',roundToken:1,action:'ability-release',
    slot:'lmb',senderExecuted:true,resolvedChargeProgress:0,targetPoint:{x:700,y:500},executionSequence:1}),true);
  owner.run("source.stamina=0;Training.mouseWorld=()=>({x:700,y:500})");
  for(let i=0;i<8;i++){
    const now=1100+i*150;
    owner.setClock(now);
    victim.setClock(now);
    owner.run("sent.length=0;Training.use('lmb',0);Training.releaseInput('lmb',0)");
    const packets=JSON.parse(owner.run("JSON.stringify(sent.filter(packet=>packet.type==='duel-action'))"));
    assert.equal(packets.length,2);
    assert.equal(packets[1].senderExecuted,false);
    victim.receive('P1',packets[0]);
    assert.ok(victim.run("ChargedAttackService.state(source)"));
    victim.receive('P1',packets[1]);
    assert.equal(victim.run("ChargedAttackService.state(source)"),null);
  }
  assert.equal(victim.run(`ProjectileStateService.get(source,'${key}').behavior.waypoint.queue.length`),0);
  assert.equal(victim.receive('P1',{type:'duel-action',roundToken:1,action:'ability-release',
    slot:'lmb',senderExecuted:true,resolvedChargeProgress:0,targetPoint:{x:800,y:500},executionSequence:2,actionSequence:99}),true);
  assert.equal(victim.run(`ProjectileStateService.get(source,'${key}').behavior.waypoint.queue.length`),1);
}
console.log('PASS online Levina rejects failed charged releases while retaining valid queued paths');

{
  const victim=client('P2','herjang');
  const packet={type:'duel-scheduled-projectile-shot',roundToken:1,
    attackId:victim.run('source.character.attacks.cannonBurst.id'),
    executionSequence:91,shotIndex:1,angle:0,sourceX:400,sourceY:500};
  assert.equal(victim.receive('P1',packet),true);
  assert.equal(victim.run('ProjectileService.items.length'),1);
  assert.equal(victim.receive('P1',packet),true);
  assert.equal(victim.run('ProjectileService.items.length'),1);
}
console.log('PASS scheduled volley shot spawns when the fire packet arrives without a second delay');

for(const [attack,damage] of [['cannonAuto',150],['cannonBurst',450]]){
  const [owner,victim]=['P1','P2'].map(pid=>client(pid,'herjang'));
  for(const h of [owner,victim])h.run(
    "RoomService.members.set('P1',{host:true});guard.x=600;guard.y=500;target.y=800;"+
    "var cannon=SummonDeployService.spawn(source,'cannon',{x:450,y:500});");
  owner.run(`RoomService.isHost=true;TriggeredAttackService.execute(cannon,source.character.attacks.${attack},0,{skipWindup:true});`);
  assert.equal(victim.receive('P1',owner.packet('duel-triggered-attack')),true);
  for(let time=1000;time<=1800;time+=20){
    for(const h of [owner,victim]){
      h.setClock(time);
      h.run('SimulationScheduleService.update(performance.now());ProjectileService.update(1)');
    }
  }
  const hits=JSON.parse(owner.run("JSON.stringify(sent.filter(packet=>packet.type==='duel-direct-projectile-commit'))"));
  assert.equal(hits.length,damage/150,attack);
  for(const hit of hits){
    assert.equal(victim.receive('P1',hit),true);
    victim.receive('P1',hit);
  }
  assert.equal(victim.run('guard.health'),1000-damage,attack);
}
console.log('PASS Herjang cannon auto and volley damage from the actual summon');

for(const [char,key] of [['runef','fire'],['veleu','rmb'],['veleu','rmbBoostedFlight'],
  ['jerry','rmb'],['kines','lmb'],['siro','rmb'],['elin','lmb'],['ezrail','lmb']]){
  for(const mode of ['range','wall','guard','target']){
    if(char==='elin'&&mode==='target')continue; // Orb does not collide with bodies.
    const [sourcePeer,host,victim]=['P1','P2','P3'].map(pid=>client(pid,char));
    for(const h of [sourcePeer,host,victim])h.run(`RoomService.members.set('P2',{host:true});
      guard.x=470;guard.y='${mode}'==='guard'?550:800;target.x='${mode}'==='target'?530:2500;target.y=500;
      if('${mode}'==='wall')DebugMapService.walls=()=>[{x:515,y:350,w:25,h:300}];
      TriggeredAttackService.execute(source,source.character.attacks['${key}'],0,{skipWindup:true,targetPoint:{x:source.x+source.character.attacks['${key}'].range,y:500}});`);
    host.run('RoomService.isHost=true');
    if(mode==='guard')sourcePeer.run("AttackGuardService.activate(guard,{shape:'circle',range:65,duration:3000},0)");
    victim.run(advance);
    assert.equal(health(victim),1000,'remote replica cannot explode on its own');
    host.run(advance);
    assert.equal(host.packet('duel-projectile-impact-confirmed'),null);
    sourcePeer.run(advance);
    const packets=JSON.parse(sourcePeer.run('JSON.stringify(sent.filter(p=>p.terminalCommit||p.type==="duel-direct-projectile-commit"))'));
    assert.ok(packets.length,char+' '+mode+' produces a result in the attacker tick');
    const packet=packets.find(p=>mode==='guard'?p.outcome==='guard':mode==='target'?p.reason==='target':['range','wall','boundary','target-point','arrival'].includes(p.reason));
    assert.ok(packet,char+' '+mode+' '+JSON.stringify(packets));
    if(mode==='guard')assert.equal(packet.outcome,'guard');
    else if(mode==='target')assert.equal(packet.reason,'target');
    else assert.ok(['range','wall','boundary','target-point','arrival'].includes(packet.reason));
    for(const h of [host,victim]){
      assert.equal(h.receive('P1',packet),true);h.receive('P1',packet);
    }
    const finalHealth=health(victim);
    if(mode==='target')assert.ok(finalHealth<1000,char+' attacker commit applies victim damage');
    else assert.equal(finalHealth,1000);
  }
}
console.log('PASS terminal projectiles: attacker resolves contacts and endpoints in its own tick');

{
 const [owner,ally,other]=['P1','P2','P3'].map(pid=>client(pid,'bell'));
 for(const h of [owner,ally,other])h.run('source.health=guard.health=100;guard.x=700;Training.mouseWorld=()=>({x:700,y:500});Training.aimAngle=()=>0');
 owner.run('CounterStockService.acquire(source,5000,1000,1000);Training.use("counter")');
 const action=owner.packet('duel-action');
 assert.equal(action.confirmedCounterKind,'normal');
 assert.equal(ally.run('CounterStockService.ready(source,1000)'),false);
 for(const h of [ally,other]){assert.equal(h.receive('P1',action),true);assert.equal(h.run('source.counterWindup.targetEntityId'),'net:P2');}
 for(const h of [owner,ally,other])h.setClock(1300);
 owner.run('CounterModuleService.update(source,1300,()=>0)');
 for(const h of [ally,other])h.receive('P1',owner.packet('duel-counter-resolve'));
 for(const h of [owner,ally,other])h.run(advance);
 assert.equal(owner.run('source.health'),400);
 assert.equal(ally.run('guard.health'),400);
}
console.log('PASS counter replay with no replicated stock, caster and ally heal');

for(const hitBeforeResolve of [false,true]){
  const [owner,host,victim]=['P1','P2','P3'].map(pid=>client(pid,'shubi'));
  for(const h of [owner,host,victim])h.run(
    "RoomService.members.set('P2',{host:true});guard.y=800;target.x=650;target.y=500;Training.aimAngle=()=>0");
  host.run('RoomService.isHost=true');
  // The shooter has allocated an execution the target never replayed.
  owner.run('AttackExecutionService.create(source,source.character.attacks.lmb,0);CounterStockService.acquire(source,5000,1000,1000);Training.use("counter")');
  for(const h of [host,victim])assert.equal(h.receive('P1',owner.packet('duel-action')),true);
  for(const h of [owner,host,victim])h.setClock(1300);
  owner.run('CounterModuleService.update(source,1300,()=>0)');
  const resolve=owner.packet('duel-counter-resolve');
  assert.equal(resolve.executionSequence,2);
  assert.equal(host.receive('P1',resolve),true);
  if(!hitBeforeResolve)assert.equal(victim.receive('P1',resolve),true);
  owner.run(advance);
  const hits=JSON.parse(owner.run("JSON.stringify(sent.filter(p=>p.type==='duel-direct-projectile-commit'))"));
  assert.equal(hits.length,6);
  for(const hit of hits)assert.equal(victim.receive('P1',hit),true);
  if(hitBeforeResolve)assert.equal(victim.receive('P1',resolve),true);
  assert.equal(health(victim),400);
  for(const hit of hits)victim.receive('P1',hit);
  assert.equal(health(victim),400);
}
console.log('PASS Shubi pellets match the shooter counter sequence and deal damage once before or after replay');
{
 const h=client('P3');
 h.run("BuffService.set(source,'stealth',1,'prior',650,{fadeDuration:400});");
 h.setClock(1500);
 h.run("BuffService.set(source,'stealth',1,'smoke',1200,{fadeDuration:500});");
 h.setClock(1651);
 assert.equal(h.run('StealthPresentationService.state(target,source).alpha'),0);
 h.run('Training.spectating=true;Training.onlineConfig={spectatorOnly:true}');
 assert.equal(h.run('StealthPresentationService.state(null,source).hideWorldUi'),true);
 const p={type:'duel-presentation',kind:'stealth-reveal',entityId:'net:P2',roundToken:1,presentationId:'early',data:{duration:600}};
 assert.equal(h.receive('P2',p),true);
 h.run("guard.teamId='a';BuffService.set(guard,'stealth',1,'snapshot',1800,{fadeDuration:400});BuffService.live(guard,'stealth')[0].start=1000;");
 h.setClock(1951);
 assert.equal(h.run('StealthPresentationService.state(target,guard).alpha'),.6);
}
console.log('PASS stealth continuity, neutral spectator and reveal before snapshot');
{
  const h=client('P1','nanamnang');
  assert.match(h.run("CharacterDescriptionService.html(source.character)"),/피격 시 회복 취소/);
}
console.log('PASS Nanamnang description');

for(const [id,stateKey,duration,angle] of [
  ['siro','movement:siro-jump',700,0],
  ['jerry','movement:jerry-blast-jump',520,Math.PI]
]){
  delete require.cache[hpath];
  const h=require(hpath);
  const deadlines=new Map();
  let timer=0;
  h.c.setTimeout=(callback,ms)=>{if(ms!==100)return 0;deadlines.set(++timer,callback);return timer;};
  h.c.clearTimeout=id=>deadlines.delete(id);
  h.settle=()=>{for(const [id,callback] of deadlines){deadlines.delete(id);callback();}};
  h.c.queueMicrotask=()=>{};
  h.setClock(1000);
  h.run(`Training.selectedCharacterId='${id}';Training.start();var jumper=Training.player;
    jumper.x=jumper.radius+12;jumper.y=500;DebugMapService.movementWalls=()=>[];
    var counter=jumper.character.attacks.counter;
    AttackModuleService.afterAttack(jumper,counter,${angle},AttackExecutionService.create(jumper,counter,${angle}));`);
  assert.equal(h.run(`jumper.actionState.get('${stateKey}').distance`),12);
  let previous=1000;
  for(const offset of [duration/2,duration-1,duration]){
    const now=1000+offset;
    h.setClock(now);
    h.run(`MovementAbilityService.update(jumper,${now},${now-previous})`);
    assert.equal(h.run(`jumper.actionState.has('${stateKey}')`),offset<duration);
    assert.ok(h.run('jumper.x>=jumper.radius-1e-6'));
    previous=now;
  }
  assert.ok(h.run('Math.abs(jumper.x-jumper.radius)<1e-6'));
}
console.log('PASS Siro and Jerry jump arcs land inside the boundary at full duration');

for(const scenario of ['two-bodies','shield-in-front','shield-behind','wall-in-front','delayed-replica','moving-shield','visible-body','predicted-body','late-immunity','expired-immunity','respawn-before-commit']){
  const [host,front,back]=['P1','P2','P3'].map(pid=>client(pid));
  host.run('RoomService.isHost=true');
  for(const h of [host,front,back])h.run(`RoomService.members.set('P1',{host:true});
    guard.x=515;target.x=550;target.y=500;
    if('${scenario}'==='shield-in-front'){guard.x=475;guard.y=545;}
    if('${scenario}'==='shield-behind'){guard.x=625;guard.y=545;}
    if('${scenario}'==='wall-in-front')DebugMapService.walls=()=>[{x:465,y:440,w:15,h:120}];
    if('${scenario}'!=='delayed-replica'||OnlineDuelService.localPid!=='P2')TriggeredAttackService.execute(source,source.character.attacks.lmb,0,{skipWindup:true});`);
  if(scenario==='moving-shield'){
    host.run('guard.x=475;guard.y=545;guard._networkStateReady=true;guard.netCollisionX=475;guard.netCollisionY=800');
  }
  if(scenario==='visible-body'||scenario==='predicted-body'){
    host.run(`target.y=800;guard._networkStateReady=true;guard.netCollisionX=515;
      guard.y=${scenario==='visible-body'?500:800};
      guard.netCollisionY=${scenario==='visible-body'?800:500};`);
  }
  if(scenario==='expired-immunity')host.run('guard.invincibleUntil=2000');
  if(scenario.startsWith('shield')||scenario==='moving-shield'){
    for(const h of [host,front])h.run("AttackGuardService.activate(guard,{shape:'circle',range:50,duration:3000},0)");
  }
  // Emulate a receiver whose local projectile has already reached its range.
  back.run(advance);
  host.run(advance);
  const commit=host.packet('duel-direct-projectile-commit');
  if(['wall-in-front','predicted-body'].includes(scenario)){
    assert.equal(commit,null);
    continue;
  }
  assert.equal(commit?.outcome,['shield-in-front','moving-shield'].includes(scenario)?'guard':'body');
  assert.equal(health(back),1000);
  assert.equal(front.run('guard.health'),1000);
  if(scenario==='late-immunity')front.run('guard.invincibleUntil=2000');
  if(scenario==='respawn-before-commit')front.run('guard.roundRespawns=1');
  for(const h of [front,back]){h.receive('P1',commit);h.receive('P1',commit);}
  if(scenario==='delayed-replica')front.run('TriggeredAttackService.execute(source,source.character.attacks.lmb,0,{skipWindup:true})');
  assert.equal(front.run('guard.health'),['two-bodies','delayed-replica','late-immunity','visible-body'].includes(scenario)?900:1000);
  assert.equal(health(back),scenario==='shield-behind'?900:1000);
  assert.equal(host.run("sent.filter(p=>p.type==='duel-direct-projectile-commit').length"),1);
  assert.equal(host.run("ProjectileService.items.length"),0);
}
console.log('PASS host tick resolves bodies, front/back shields, and a blocking wall without reports');

{
  const [owner,defender]=['P1','P2'].map(pid=>client(pid));
  for(const h of [owner,defender])h.run(
    "RoomService.members.set('P1',{host:true});guard.x=475;guard.y=545;target.y=800;"+
    "AttackGuardService.activate(guard,{shape:'circle',range:65,duration:3000,onBlock:{counterKind:'parry',counterWindow:1000}},0)");
  owner.run('RoomService.isHost=true;TriggeredAttackService.execute(source,source.character.attacks.lmb,0,{skipWindup:true});'+advance);
  const commit=owner.packet('duel-direct-projectile-commit');
  assert.equal(commit.outcome,'guard');
  assert.equal(defender.run('ProjectileService.items.length'),0);
  defender.receive('P1',commit);
  defender.receive('P1',commit);
  assert.equal(defender.run('CounterStockService.ready(guard,performance.now())'),true);
  assert.equal(defender.run('CounterStockService.charges(guard,performance.now())'),1);
  assert.equal(defender.run('CounterStockService.peekKind(guard,performance.now())'),'parry');
}
console.log('PASS parry grants one counter when the block arrives before the projectile replica');


for(const scenario of ['stale-protection','protected-at-contact','expires-before-contact']){
  const [owner,victim]=['P1','P2'].map(pid=>client(pid));
  for(const h of [owner,victim])h.run(
    "RoomService.members.set('P1',{host:true});guard.x=515;guard.y=500;target.y=800");
  owner.run('RoomService.isHost=true;guard.roundRespawns=1;guard.spawnProtectionUntil=4500');
  victim.run("guard.baseX=515;guard.baseY=500;OnlineDuelService.finishRoundRespawn('P2',guard,1)");
  for(const h of [owner,victim])h.run(
    'TriggeredAttackService.execute(source,source.character.attacks.lmb,0,{skipWindup:true})');
  if(scenario!=='expires-before-contact'){
    victim.setClock(1300);
    victim.run('Training.endSpawnProtection(guard)');
  }
  const contactAt={ 'stale-protection':1350,'protected-at-contact':1250,'expires-before-contact':4050 }[scenario];
  owner.setClock(contactAt);
  owner.run(advance);
  const commit=owner.packet('duel-direct-projectile-commit');
  assert.equal(commit.outcome,'body');
  victim.setClock(contactAt+100);
  victim.run('OnlineDuelService.hostContactAgeMs=()=>100');
  victim.receive('P1',commit);
  victim.receive('P1',commit);
  assert.equal(victim.run('guard.health'),scenario==='protected-at-contact'?1000:900,scenario);
  assert.equal(victim.run('ProjectileService.items.length'),0);
}
console.log('PASS direct hits use victim spawn protection at contact despite stale snapshots and late delivery');


{
  const [shooter,host,victim]=['P1','P2','P3'].map(pid=>client(pid,'jerry'));
  for(const h of [shooter,host,victim])h.run("RoomService.members.set('P2',{host:true});guard.y=800;target.x=650;target.y=500;");
  host.run('RoomService.isHost=true');
  shooter.run('TriggeredAttackService.execute(source,source.character.attacks.lmb,0,{targetPoint:{x:650,y:500},skipWindup:true})');
  const launch=shooter.packet('duel-triggered-attack');
  for(const h of [host,victim])assert.equal(h.receive('P1',launch),true);
  victim.run(advance);
  assert.equal(health(victim),1000);
  host.run(advance);
  assert.equal(host.packet('duel-projectile-impact-confirmed'),null);
  shooter.run(advance);
  const commit=shooter.packet('duel-projectile-impact-confirmed');
  assert.ok(commit?.terminalCommit);
  victim.receive('P1',commit);
  assert.equal(health(victim),900);
  victim.receive('P1',commit);
  assert.equal(health(victim),900);
}
console.log('PASS remote grenade launch, attacker endpoint and exactly one replicated explosion');

for(const dodgeTiming of ['before-contact','after-contact','before-contact-with-stale-immunity']){
  const [host,victim]=['P1','P2'].map(pid=>client(pid));
  host.run("RoomService.isHost=true;guard.x=515;guard.y=500;target.y=800");
  victim.run("RoomService.members.set('P1',{host:true});guard.x=515;guard.y=500;target.y=800");
  for(const h of [host,victim])h.run("TriggeredAttackService.execute(source,source.character.attacks.lmb,0,{skipWindup:true});");
  if(dodgeTiming==='before-contact-with-stale-immunity')host.run('guard.invincibleUntil=2000');
  host.run(advance);
  const commit=host.packet('duel-direct-projectile-commit');
  assert.equal(commit?.targetId,'net:P2');
  if(dodgeTiming==='after-contact')victim.setClock(1050);
  victim.run('JustDodgeService.begin(guard,performance.now())');
  victim.setClock(1150);
  victim.run('JustDodgeService.expire(guard,performance.now())');
  victim.run(`RoomService.hostConnection={_duelsClockSample:{at:Date.now(),offset:${commit.sentAt}-Date.now()+140,elapsed:300}};`);
  victim.receive('P1',commit);
  victim.receive('P1',commit);
  assert.equal(victim.run('guard.health'),dodgeTiming==='after-contact'?900:1000);
  assert.equal(victim.run('guard.justDodgeConsumed'),dodgeTiming!=='after-contact');
  assert.equal(victim.run('CounterStockService.ready(guard,performance.now())'),dodgeTiming!=='after-contact');
}
console.log('PASS delayed contact honors the earlier dodge and rejects the later dodge');
