const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {run}=require('./support/runtime-harness.cjs');
const result=run(`Object.fromEntries(Object.entries(GAME_DATA.characters).map(([id,c])=>[id,{
  html:CharacterDescriptionService.html(c),
  keys:c.tooltipSkills.flatMap(s=>s.inlineStages||[s]).map(s=>s.key),
  summons:c.summonSpecs?.length||0
}]))`);
const roster=JSON.parse(fs.readFileSync(path.join(__dirname,'../src/data/characters/index.json'),'utf8')).characters;
assert.equal(Object.keys(result).length,roster.length);
const stagePattern=/^(LMB|RMB) (I|II|III|IV|V)$/;
for(const [id,{html,keys,summons}] of Object.entries(result)){
  assert.ok(html.includes('duels-tip-skill-head'),id);
  assert.ok(!/\{[\w:][^{}]*\}|undefined|NaN|(?:기절|빙결|회피|화염) 초/.test(html),id);
  assert.equal((html.match(/\[SUMMON\]/g)||[]).length,summons,id);
  for(const key of keys){
    assert.doesNotMatch(key,/드래그|홀드|[↑←↓→]/,id+': '+key);
    const match=stagePattern.exec(key);
    if(match&&keys.includes(match[1])){
      assert.ok(!html.includes('['+key+']'),id+': '+key);
      assert.ok(html.includes((['I','II','III','IV','V'].indexOf(match[2])+1)+'단계'),id+': '+key);
    }else assert.ok(html.includes('['+key+']'),id+': '+key);
  }
}
const plain=id=>result[id].html.replace(/<[^>]*>/g,'');
assert.equal((plain('kines').match(/\[RMB DRAG\]/g)||[]).length,4);
for(const direction of ['위','왼쪽','아래','오른쪽']){
  assert.ok(plain('kines').includes(direction+' 방향'),direction);
}
assert.match(plain('levina'),/최대 0\.5초 홀드/);
assert.match(plain('reika'),/대검 투척피해 200강하피해 200/);
assert.match(plain('reika'),/대검피해 100화염 100\/초 2초검기피해 100화염 100\/초 2초/);
assert.match(plain('sherbet'),/일반피해 100타이밍 성공피해 200빙결 0\.5초스테미나 150/);
assert.match(plain('lunet'),/적피해 50무력화 넉백\(중\)독 50\/초 3초아군회복 100재생 100\/초 3초/);
assert.ok(result.lunet.html.includes('rgb(170,255,90)'));
assert.match(plain('tinya'),/\[RMB DRAG\][^[]*스테미나 0/);
assert.doesNotMatch(plain('tinya').split('[RMB DRAG]')[1].split('[L-Shift]')[0],/피해 20/);
assert.match(plain('miaruky'),/재생 160\/초 부여/);
assert.ok(!result.miaruky.html.split('[SUMMON]')[1].includes('[MOVE SPEED]'));
console.log('PASS roster, skill keys, stages, summon layout, values and shared effect colors');
const sections=id=>result[id].html.split('<section class="duels-tip-skill">').slice(1);
const row=(id,key)=>sections(id).find(section=>section.includes('>['+key+']</strong>'));
for(const id of Object.keys(result)){
  for(const section of sections(id)){
    if(/>\[L-Shift(?: |\])/.test(section))assert.doesNotMatch(section,/선딜/,id);
  }
}
assert.match(row('sherbet','LMB'),/0\.3초의 선딜레이 후 냉기 공격\. 선딜레이 도중 다시 클릭하면 즉시 공격/);
assert.match(row('gereta','RMB HOLD'),/0\.35초의 선딜레이 후/);
assert.match(row('intu','LMB SNIPER'),/0\.3초의 선딜레이 후/);
assert.match(row('runef','RMB'),/0\.3초의 선딜레이 후/);
assert.doesNotMatch(row('runef','RMB/LMB'),/선딜레이 후/);
assert.doesNotMatch(row('runef','RMB/RMB'),/선딜레이 후/);
assert.match(row("runef","RMB/LMB").replace(/<[^>]*>/g,""),/화염 마법 선딜레이 중/);
assert.match(row("runef","RMB/RMB").replace(/<[^>]*>/g,""),/화염 마법 선딜레이 중/);
assert.match(row('runef','RMB/RMB'),/0\.35초 간격/);
assert.match(row('tinya','LMB'),/0\.375초의 선딜레이 후/);
assert.doesNotMatch(row('tinya','RMB DRAG'),/선딜/);
console.log('PASS counter windup omitted, timed attacks show configured seconds');
assert.match(row('kanon','STOPPED SPACE/LMB'),/짧게 전진하며 두 번 연속 타격/);
assert.doesNotMatch(row('kanon','STOPPED SPACE/LMB'),/선딜/);

for(const [id,{html}] of Object.entries(result)){
  const main=html.split('<section class="duels-tip-group"')[0];
  const inputKeys=[...main.matchAll(/class="duels-skill-key">\[(?:STOPPED SPACE\/)?(ALWAYS|LMB|RMB|L-Shift)(?=[\s/\]])/g)].map(match=>match[1]);
  const order=['ALWAYS','LMB','RMB','L-Shift'];
  assert.deepEqual(inputKeys,[...inputKeys].sort((a,b)=>order.indexOf(a)-order.indexOf(b)),id);
}
console.log('PASS all character cards use the same basic input order');

assert.match(plain('raise'),/피해 67~800/);
assert.match(plain('raise'),/피해 50~600/);
