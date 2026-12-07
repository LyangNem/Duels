/* 공용 delivery.area 지연·발사 좌표·룰리 도달/채움 시점 회귀. 실전 온라인 대체 아님. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');let now=1000;const hits=[];
const c=vm.createContext({console,Map,Set,WeakMap,Math,performance:{now:()=>now},EMPTY_RUNTIME_ITEMS:[],GAME_DATA:{frameMs:1000/60},EntitySimulationAuthorityService:{isLocal:()=>true},Training:{},AreaAttackService:{execute:(source,spec,angle,module,volley,options)=>hits.push({at:now,source,spec,angle,module,options})}});
function load(file,name){vm.runInContext(fs.readFileSync(path.join(root,file),'utf8')+`;globalThis.${name}=${name};`,c)}
for(const name of ['characterValue','characterCount','characterSum','characterProduct','freezeCharacterData','CHARACTER_RULES'])load('src/data/'+name+'.js',name);
c.CHARACTER_DATA={ruli:vm.runInContext('('+fs.readFileSync(path.join(root,'src/data/characters/ruli.js'),'utf8')+')',c)};
load('src/data/CharacterDataService.js','CharacterDataService');const ch=c.CharacterDataService.compile('ruli');
load('src/core/SimulationScheduleService.js','SimulationScheduleService');load('src/combat/AttackModuleService.js','AttackModuleService');
const visual=ch.attacks.lmb.modules.find(m=>m.type==='effect.spawn');assert.equal(visual.duration,140);assert.equal(ch.attacks.lmb.modules[0].travelDelay,visual.duration*visual.travelFraction);
for(const replay of [false,true])for(const stage of [1,4,7]){
 now=1000;hits.length=0;c.SimulationScheduleService.clear();const source={id:'ruli',alive:true,x:100,y:200,radius:20};
 const delay=63+(stage-1)*12;
 const attack={...ch.attacks.lmb,modules:ch.attacks.lmb.modules.map(m=>m.type==='delivery.area'?{...m,centerDistance:54+(stage-1)*72,travelDelay:delay}:m)};
 c.AttackModuleService.deliver(source,attack,.3,{execution:{skipWindup:replay},hits:0});assert.equal(hits.length,0);
 source.x=900;source.y=950;now=999+delay;c.SimulationScheduleService.update(now);assert.equal(hits.length,0);
 now=1000+delay;c.SimulationScheduleService.update(now);assert.equal(hits.length,1);assert.equal(hits[0].at,1000+delay);assert.equal(hits[0].options.geometrySource.x,100);assert.equal(hits[0].options.geometrySource.y,200);assert.equal(hits[0].module.centerDistance,54+(stage-1)*72);
 now=1400;c.SimulationScheduleService.update(now);assert.equal(hits.length,1);
}
now=1000;hits.length=0;const source={alive:true,x:100,y:200};c.AttackModuleService.deliver(source,ch.attacks.lmb,0,{execution:{}});source.alive=false;now=1200;c.SimulationScheduleService.update(now);assert.equal(hits.length,0);
// 기존 일반 area 공격은 계속 즉시 전달한다.
now=1000;source.alive=true;hits.length=0;c.AttackModuleService.deliver(source,{modules:[{type:'delivery.area',shape:'circle',range:50}]},0,{execution:{}});assert.equal(hits.length,1);assert.equal(hits[0].options.geometrySource,null);
c.GAME_DATA.characters={ruli:ch};c.EntityService={items:new Map()};load('src/render/RuliRulerPresentationService.js','RuliRulerPresentationService');let fills=0;
const ctx={save(){},restore(){},translate(){},rotate(){},strokeRect(){},fillRect(){fills++},beginPath(){},moveTo(){},lineTo(){},stroke(){}};
const fx={x:100,y:200,tx:400,ty:200,strikeWidth:72,strikeLength:128,animateOutline:true,travelFraction:visual.travelFraction};
c.RuliRulerPresentationService.drawStrike(ctx,fx,1,62/visual.duration);assert.equal(fills,0);c.RuliRulerPresentationService.drawStrike(ctx,fx,1,63/visual.duration);assert.equal(fills,1);
console.log('PASS Ruli 1/4/7단계: 도달 전 피해없음·63~135ms 전달/채움·발사좌표고정·원격 skipWindup 유지·1회·사망취소·기존즉시범위 유지');

const {run,setClock}=require('./support/runtime-harness.cjs');
setClock(1000);
run(`Training.selectedCharacterId='ruli';Training.start();
  Training.player.x=500;Training.player.y=500;Training.player.debugControl={staminaInfinite:true};
  globalThis.rulerPointer={x:800,y:500};
  Training.mouseWorld=()=>rulerPointer;Training.aimAngle=()=>0;
  ProgressStateService.apply(Training.player,{stateKey:'ruli-range-stage',operation:'set',value:4,max:7})`);
const currentStage=()=>run("ProgressStateService.state(Training.player,'ruli-range-stage').value");
const point=(x,y=500)=>run(`rulerPointer={x:${x},y:${y}};PointerHoldInputService.update(performance.now())`);
const press=()=>run("PointerHoldInputService.press('rmb')");
const release=()=>run("PointerHoldInputService.release('rmb')");
press();release();assert.equal(currentStage(),4);
press();
point(850);assert.equal(currentStage(),4);
point(872);assert.equal(currentStage(),5);
point(1016);assert.equal(currentStage(),7);
point(944);assert.equal(currentStage(),6);
release();

point(680);press();
point(608);assert.equal(currentStage(),5);
point(500);assert.equal(currentStage(),4);
point(428);assert.equal(currentStage(),3);
point(356);assert.equal(currentStage(),2);
point(150);assert.equal(currentStage(),1);
release();

run('ProgressStateService.apply(Training.player,{stateKey:"ruli-range-stage",operation:"set",value:7,max:7})');
point(700);press();
point(430);assert.equal(currentStage(),4);
point(286);assert.equal(currentStage(),2);
release();
press();point(214);assert.equal(currentStage(),3);release();

point(716);press();
point(500,716);assert.equal(currentStage(),3,'circling at the same radius does not change range');
release();

point(720);press();point(501);assert.equal(currentStage(),1);
point(179);assert.equal(currentStage(),1,'crossing cannot increase the minimum stage');
release();
for(const samples of [
  [[690,550],[620,550],[550,550],[532,550],[510,550],[495,550],[460,550],[390,550],[320,550]],
  [[690,550],[320,550]],
  [[690,545],[645,535],[603,525],[563,516],[522,507],[480,498],[440,489],[396,480],[350,470]]
]){
  run('ProgressStateService.apply(Training.player,{stateKey:"ruli-range-stage",operation:"set",value:7,max:7})');
  point(...samples[0]);
  press();
  let previous=7;
  for(const cursor of samples.slice(1)){
    point(...cursor);
    assert.ok(currentStage()<=previous,'range must never increase during a crossing');
    previous=currentStage();
  }
  assert.ok(currentStage()<=3,'range must keep decreasing past the center');
  release();
}
run(`const rulerPlayer=Training.player;
  ProgressStateService.apply(rulerPlayer,{stateKey:"ruli-range-stage",operation:"set",value:3,max:7});
  AbilityService.activate(rulerPlayer,rulerPlayer.character.abilities.rmb,
    {event:'input.press',inputSlot:'rmb',modeStep:-1,network:true,targetPoint:{x:1000,y:500}})`);
assert.equal(currentStage(),2,'remote replay follows the sender step even with an outward target point');
console.log('PASS Ruli drag: steps, reversal, limits, center crossing and remote replay');

run(`globalThis.rulerGuideAngles=[];
  globalThis.rulerGuideContext=new Proxy({globalAlpha:1,
    rotate:angle=>rulerGuideAngles.push(angle),
    fillText:()=>{throw new Error('guide should not draw labels');}
  },{get:(target,key)=>target[key]??(()=>{})});`);
point(690,550);press();
point(550,550);point(320,550);
run('RuliRulerPresentationService.drawDistanceGuide(rulerGuideContext,Training.player)');
point(320,420);
run('RuliRulerPresentationService.drawDistanceGuide(rulerGuideContext,Training.player)');
assert.equal(run('rulerGuideAngles[0]'),Math.atan2(50,-180));
assert.equal(run('rulerGuideAngles[1]'),Math.atan2(-80,-180));
release();
run('RuliRulerPresentationService.drawDistanceGuide(rulerGuideContext,Training.player)');
assert.equal(run('rulerGuideAngles.length'),2,'guide disappears after release');

run(`const p=Training.player;p.debugControl.staminaInfinite=false;p.stamina=85;
  ProgressStateService.apply(p,{stateKey:'ruli-range-stage',operation:'set',value:4,max:7});`);
point(800);press();point(1016);release();
assert.equal(currentStage(),6);
assert.equal(run('Training.player.stamina'),5);
for(const [stage,delay,duration] of [[1,63,140],[4,99,220],[7,135,300]]){
  run(`ProgressStateService.apply(Training.player,{stateKey:'ruli-range-stage',operation:'set',value:${stage},max:7})`);
  const timings=run(`ProgressScaledAttackService.resolve(Training.player,Training.player.character.attacks.lmb)
    .modules.map(m=>m.travelDelay??m.duration)`);
  assert.deepEqual(Array.from(timings),[delay,duration]);
}
run('Training.player.stamina=40');
point(800);press();point(872);release();
assert.equal(currentStage(),7);
assert.equal(run('Training.player.stamina'),40);

run(`Training.player.debugControl.staminaInfinite=true;
  ProgressStateService.apply(Training.player,{stateKey:'ruli-range-stage',operation:'set',value:7,max:7});`);
point(645);press();point(420);
const crossedStage=currentStage();
point(420,660);
assert.ok(currentStage()<crossedStage,'outward adjustment responds to the new aim after crossing');
release();
run("ProgressStateService.apply(Training.player,{stateKey:'ruli-range-stage',operation:'set',value:7,max:7})");
point(800);press();point(940);point(868);
assert.equal(currentStage(),6,'reversing by one step from the limit responds immediately');
release();
