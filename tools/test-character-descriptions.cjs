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
    const match=stagePattern.exec(key);
    if(match&&keys.includes(match[1])){
      assert.ok(!html.includes('['+key+']'),id+': '+key);
      assert.ok(html.includes((['I','II','III','IV','V'].indexOf(match[2])+1)+'단계'),id+': '+key);
    }else assert.ok(html.includes('['+key+']'),id+': '+key);
  }
}
const plain=id=>result[id].html.replace(/<[^>]*>/g,'');
assert.match(plain('reika'),/대검 투척피해 200강하피해 200/);
assert.match(plain('reika'),/대검피해 100화염 2초검기피해 100화염 2초/);
assert.match(plain('sherbet'),/일반피해 100타이밍 성공피해 200빙결 0\.5초스테미나 150/);
assert.match(plain('lunet'),/적피해 50무력화 넉백\(중\)독 3초, 피해 50\/초아군회복 50재생 3초, 회복 100\/초/);
assert.ok(result.lunet.html.includes('rgb(170,255,90)'));
assert.match(plain('tinya'),/\[RMB DRAG\][^[]*스테미나 0/);
assert.doesNotMatch(plain('tinya').split('[RMB DRAG]')[1].split('[L-Shift]')[0],/피해 20/);
assert.match(plain('miaruky'),/재생 부여 \(회복 40\/0\.25초\)/);
assert.ok(!result.miaruky.html.split('[SUMMON]')[1].includes('[MOVE SPEED]'));
console.log('PASS roster, skill keys, stages, summon layout, values and shared effect colors');
