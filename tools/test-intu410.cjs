const assert=require('node:assert/strict');const {run,setClock}=require('./support/runtime-harness.cjs');
run(`Training.selectedCharacterId='intu';Training.start();Training.player.x=500;Training.player.y=500;Training.mouseWorld=()=>({x:1000,y:500});Training.aimAngle=()=>0;CounterStockService.acquire(Training.player,5000,1000,1000);Training.use('counter');`);
setClock(1300);run('CounterModuleService.update(Training.player,1300)');
assert.equal(run('ProjectileService.items.length'),1);
assert.equal(run('ProjectileService.items[0].attack.id'),'attack.intu.sniper-counter');
for(const field of ['radius','hitRadius'])assert.equal(run(`ProjectileService.items[0].${field}`),14.7);
run('ProjectileService.clear();TriggeredAttackService.execute(Training.player,Training.player.character.attacks.sniper,0)');
for(const field of ['radius','hitRadius'])assert.equal(run(`ProjectileService.items[0].${field}`),14.7);
console.log('PASS410 actual counter first shot and converted sniper shot both render/collide at radius14.7');
