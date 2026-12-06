const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 let resolveLoad,cacheWrites=[],artChanges=[];const user={uid:'uid'};
 const c={console,GameEvents:{emit:(kind,value)=>artChanges.push([kind,value])},AccountState:{current:null},AccountUI:{enter:a=>c.AccountState.current=a,updateChip:()=>{},setSyncState:()=>{}},ProfileSettingsUI:{render:()=>{}},PlayerProfileService:{snapshot:a=>a},RoomService:{localMember:()=>null},document:{getElementById:()=>null},FirebaseAccountCacheService:{load:()=>({duelsAccountReady:true,characterRecords:{siro:100},characterStats:{siro:{wins:1}}}),save:(profile)=>cacheWrites.push(profile)},DuelsFirebase:{currentUser:()=>user,loadOwnAccount:()=>new Promise(resolve=>resolveLoad=resolve)}};
 vm.createContext(c);for(const [file,name] of [['src/account/FirebaseAccountSetupUI.js','FirebaseAccountSetupUI'],['src/account/CharacterRecordProgressionService.js','CharacterRecordProgressionService']])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8')+'\nthis.'+name+'='+name,c);
 const flush=()=>new Promise(resolve=>setImmediate(resolve));
 await c.FirebaseAccountSetupUI.afterGoogleLogin(user);assert.equal(c.AccountState.current.characterRecords.siro,100);
 // Settlement finalizes while the old login response is in flight.
 c.AccountState.current.characterRecords={siro:200};c.AccountState.current.characterStats={siro:{wins:2}};
 c.CharacterRecordProgressionService.setAuthoritativeProgress({characterRecords:{siro:200},characterStats:{siro:{wins:2}}});assert.equal(cacheWrites.at(-1).characterRecords.siro,200);
 resolveLoad({duelsAccountReady:true,displayName:'updated profile',characterRecords:{siro:100},characterStats:{siro:{wins:1}}});await flush();
 assert.equal(c.AccountState.current.characterRecords.siro,200);assert.equal(c.AccountState.current.characterStats.siro.wins,2);assert.equal(c.AccountState.current.displayName,'updated profile');assert.equal(cacheWrites.at(-1).characterRecords.siro,200);
 // Pending optimistic state is preserved but must not replace confirmed cache.
 await c.FirebaseAccountSetupUI.afterGoogleLogin(user);c.AccountState.current.recordSettlementPending=true;c.AccountState.current.characterRecords={siro:300};resolveLoad({duelsAccountReady:true,characterRecords:{siro:200},characterStats:{siro:{wins:2}}});await flush();assert.equal(c.AccountState.current.characterRecords.siro,300);assert.equal(cacheWrites.at(-1).characterRecords.siro,200);
 await c.FirebaseAccountSetupUI.afterGoogleLogin(user);
 resolveLoad({duelsAccountReady:true,profile:{aceDefaultArt:{siro:false}},characterRecords:{siro:26000}});await flush();
 assert.equal(c.AccountState.current.profile.aceDefaultArt.siro,false);
 assert.equal(artChanges.at(-1)[1].characterIds.includes('siro'),true);
 await c.FirebaseAccountSetupUI.afterGoogleLogin(user);
 c.AccountState.current.profile.aceDefaultArt={siro:true};
 resolveLoad({duelsAccountReady:true,profile:{aceDefaultArt:{siro:false,lime:false}},characterRecords:{siro:26000}});await flush();
 assert.equal(c.AccountState.current.profile.aceDefaultArt.siro,true);
 assert.equal(c.AccountState.current.profile.aceDefaultArt.lime,false);
 assert.equal(cacheWrites.at(-1).profile.aceDefaultArt.siro,true);
 console.log('PASS ACE art refresh after login and preservation of an in-flight local toggle');
 console.log('PASS delayed login cannot overwrite confirmed/new or pending record; authoritative progress cache refreshed; profile updates retained');
})().catch(e=>{console.error(e);process.exitCode=1});
