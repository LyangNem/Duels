const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

(async()=>{
  let now=1000;
  const requests=[];
  const context={
    Date:{now:()=>now},
    ProfileCharacterService:{has:id=>['latis','geopin'].includes(id)},
    AccountService:{request(endpoint,options){
      assert.equal(endpoint,'/ranking/character');
      return new Promise((resolve,reject)=>requests.push({id:JSON.parse(options.body).charId,resolve,reject}));
    }}
  };
  const source=fs.readFileSync(path.join(__dirname,'../src/account/CharacterRecordService.js'),'utf8');
  const service=vm.runInNewContext(source+'\nCharacterRecordService',context);
  assert.equal(requests.length,0);

  const first=service.ranking('latis');
  const duplicate=service.ranking('latis');
  const other=service.ranking('geopin');
  assert.deepEqual(requests.map(request=>request.id),['latis','geopin']);
  now=2000;
  requests[0].resolve({entries:[]});
  requests[1].resolve({entries:[]});
  assert.equal(await first,await duplicate);
  await other;

  now=31999;
  await service.ranking('latis');
  assert.equal(requests.length,2);
  now=32000;
  const expired=service.ranking('latis');
  requests[2].reject(new Error('temporary failure'));
  await assert.rejects(expired,/temporary failure/);
  const retry=service.ranking('latis');
  assert.equal(requests.length,4);
  requests[3].resolve({entries:[]});
  await retry;
  console.log('PASS ranking detail cooldown, concurrent requests, and retry');
})().catch(error=>{console.error(error);process.exitCode=1;});
