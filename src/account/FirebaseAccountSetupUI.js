

const FirebaseAccountSetupUI={
  firebaseUser:null,
  gate(){return document.getElementById('duels3-account-setup-gate')},
  message(text='',kind=''){
    const el=document.getElementById('duels3-account-setup-message');
    if(!el)return;
    el.textContent=String(text||'');
    el.className=`duels3-account-setup-msg${kind?` ${kind}`:''}`;
  },
  open(user){
    this.firebaseUser=user||globalThis.DuelsFirebase?.currentUser?.()||null;
    this.message('');
    const account=document.getElementById('duels3-account-setup-google-account');
    if(account){
      account.textContent=this.firebaseUser
        ?`Google 계정: ${this.firebaseUser.email||this.firebaseUser.displayName||this.firebaseUser.uid}`
        :'';
    }
    this.gate()?.classList.remove('hidden');
    const input=document.getElementById('duels3-new-account-nickname');
    if(input){input.value='';input.focus();}
  },
  close(){this.gate()?.classList.add('hidden')},
  accountForGame(data,user){
    const profile=(data&&typeof data.profile==='object')?data.profile:{};
    const displayName=String(data?.displayName||user?.displayName||'플레이어').trim().slice(0,24)||'플레이어';
    const mainCharacterId=(typeof data?.mainCharacterId==='string'&&data.mainCharacterId)
      ?data.mainCharacterId
      :(typeof profile.mainCharacterId==='string'&&profile.mainCharacterId?profile.mainCharacterId:null);
    const mainCharacterExplicit=data?.mainCharacterExplicit===true||profile.mainCharacterExplicit===true;
    return {
      version:Number(data?.version)||2,
      accountId:String(user?.uid||data?.accountId||''),
      firebaseUid:String(user?.uid||''),
      displayName,
      characterRecords:{...(data?.characterRecords||{})},
      characterStats:{...(data?.characterStats||{})},
      mainCharacterId,
      mainCharacterExplicit,
      profile:{...profile,mainCharacterId,mainCharacterExplicit},
      permissions:{
        debugTools:
          data?.permissions?.debugTools===true,
        accountAdmin:
          data?.permissions?.accountAdmin===true,
        rankingAdmin:
          data?.permissions?.rankingAdmin===true
      },
      firebaseAccount:true,
      isGuest:false
    };
  },
  async enterFirebaseProfile(profile,user){
    const account=this.accountForGame(profile,user);
    this.close();
    AccountUI.enter(account,'firebase');
    return account;
  },
  async afterGoogleLogin(resultOrUser){
    const user=
      resultOrUser?.user||
      resultOrUser||
      globalThis.DuelsFirebase
        ?.currentUser?.();

    if(!user){
      throw new Error(
        'Google 로그인 정보를 확인할 수 없습니다.'
      );
    }

    this.firebaseUser=user;

    const cached=
      FirebaseAccountCacheService
        .load(user);

    if(cached){
      /*
       * Firebase Auth가 UID를 확인한 순간 캐시 프로필로 즉시 진입한다.
       * 이 캐시는 화면 복원용일 뿐이며 관리자 권한은 항상 false다.
       * 실제 서버 계정은 아래 백그라운드 요청으로 다시 확인한다.
       */
      const cachedAccount=
        this.accountForGame(
          cached,
          user
        );

      cachedAccount.firebaseSyncPending=true;

      this.close();
      AccountUI.enter(
        cachedAccount,
        'firebase'
      );

      const artAtLoad=cachedAccount.profile.aceDefaultArt;
      const progressAtLoad=typeof CharacterRecordProgressionService!=='undefined'
        ?CharacterRecordProgressionService.authoritativeProgress
        :null;
      void globalThis.DuelsFirebase
        .loadOwnAccount()
        .then(profile=>{
          if(
            profile?.duelsAccountReady===true
          ){
            const authoritative=
              this.accountForGame(
                profile,
                user
              );
            const current=AccountState.current;
            const localArt=current?.profile?.aceDefaultArt;
            if(current?.firebaseUid===user.uid&&localArt!==artAtLoad){
              const mergedArt={...authoritative.profile.aceDefaultArt};
              for(const [id,value] of Object.entries(localArt||{})){
                if(artAtLoad?.[id]!==value)mergedArt[id]=value;
              }
              authoritative.profile.aceDefaultArt=mergedArt;
            }
            const changedCardIds=Object.keys({
              ...current?.profile?.aceDefaultArt,...authoritative.profile.aceDefaultArt
            }).filter(id=>(current?.profile?.aceDefaultArt?.[id]===false)!==
              (authoritative.profile.aceDefaultArt?.[id]===false)||
              current?.characterRecords?.[id]!==authoritative.characterRecords[id]);
            const progressChanged=typeof CharacterRecordProgressionService!=='undefined'&&
              CharacterRecordProgressionService.authoritativeProgress!==progressAtLoad;
            if(current?.firebaseUid===user.uid&&
              (current.recordSettlementPending===true||progressChanged)){
              // A login fetch started before a settlement cannot roll it back.
              authoritative.characterRecords={...(current.characterRecords||{})};
              authoritative.characterStats={...(current.characterStats||{})};
              authoritative.recordSettlementPending=!!current.recordSettlementPending;
            }
            const confirmed=authoritative.recordSettlementPending===true&&
              typeof CharacterRecordProgressionService!=='undefined'
              ?CharacterRecordProgressionService.authoritativeProgress
              :null;
            FirebaseAccountCacheService.save({
              ...profile,
              profile:authoritative.profile,
              characterRecords:authoritative.recordSettlementPending===true
                ?(confirmed?.characterRecords||profile.characterRecords||{})
                :authoritative.characterRecords,
              characterStats:authoritative.recordSettlementPending===true
                ?(confirmed?.characterStats||profile.characterStats||{})
                :authoritative.characterStats
            },user);
            authoritative.firebaseSyncPending=false;

            if(
              globalThis.DuelsFirebase
                ?.currentUser?.()?.uid===
              user.uid
            ){
              AccountState.current=
                authoritative;

              AccountUI.updateChip();
              ProfileSettingsUI.render();

              const localMember=
                typeof RoomService!=='undefined'
                  ?RoomService.localMember?.()
                  :null;

              if(
                localMember &&
                typeof PlayerProfileService!=='undefined'
              ){
                localMember.profile=
                  PlayerProfileService
                    .snapshot(
                      authoritative
                    );
              }
              if(changedCardIds.length&&typeof GameEvents!=='undefined'){
                GameEvents.emit('character-record-changed',{
                  characterIds:changedCardIds,local:true
                });
              }
            }

            return;
          }

          /*
           * 서버에서 계정 준비 상태가 사라졌다면 오래된 캐시를 폐기하고
           * 계정 설정 화면으로 전환한다.
           */
          FirebaseAccountCacheService
            .remove(user.uid);

          if(
            globalThis.DuelsFirebase
              ?.currentUser?.()?.uid===
            user.uid
          ){
            AccountState.current=null;
            AccountUI.updateChip();
            document
              .getElementById(
                'duels3-account-gate'
              )
              ?.classList.add(
                'hidden'
              );
            this.open(user);
          }
        })
        .catch(error=>{
          console.error(
            '[Duels] Firebase 계정 백그라운드 동기화 실패',
            error
          );

          if(
            globalThis.DuelsFirebase
              ?.currentUser?.()?.uid===
            user.uid &&
            AccountState.current
              ?.firebaseUid===
            user.uid
          ){
            AccountState.current.firebaseSyncPending=false;
            AccountUI.updateChip();
            AccountUI.setSyncState(
              '동기화 실패',
              'error'
            );
          }
        });

      return cachedAccount;
    }

    /*
     * 첫 로그인/캐시 없음은 서버에서 계정 존재 여부를 알아야 하므로
     * 기존처럼 1회 기다린다. 성공 후부터는 캐시가 생겨 다음 새로고침이 빨라진다.
     */
    const profile=
      await globalThis.DuelsFirebase
        .loadOwnAccount();

    if(
      profile?.duelsAccountReady===true
    ){
      FirebaseAccountCacheService
        .save(profile,user);

      return this.enterFirebaseProfile(
        profile,
        user
      );
    }

    document
      .getElementById(
        'duels3-account-gate'
      )
      ?.classList.add('hidden');

    this.open(user);
    return null;
  },
  async createNew(){
    const user=this.firebaseUser||globalThis.DuelsFirebase?.currentUser?.();
    if(!user){
      this.message('Google 로그인이 필요합니다.','error');
      return false;
    }

    const input=
      document.getElementById(
        'duels3-new-account-nickname'
      );

    const displayName=
      String(input?.value||'')
        .replace(/[\u0000-\u001f\u007f]/g,'')
        .trim();

    if(!displayName){
      this.message('사용할 닉네임을 입력하세요.','error');
      input?.focus();
      return false;
    }

    if(displayName.length>24){
      this.message('닉네임은 24자 이하로 입력하세요.','error');
      input?.focus();
      return false;
    }

    const confirmed=confirm(
      `닉네임을 "${displayName}"(으)로 설정하고 새 계정을 생성할까요?\n\n`+
      `닉네임은 최초 1회만 설정할 수 있습니다.`
    );
    if(!confirmed)return false;

    const button=
      document.getElementById(
        'duels3-new-account-confirm'
      );
    if(button)button.disabled=true;

    this.message('새 계정을 생성하는 중입니다.');

    try{
      const account=
        await globalThis.DuelsFirebase
          .createOwnAccount({
            displayName
          });

      if(!account?.duelsAccountReady){
        throw new Error(
          '새 계정 생성 결과를 확인할 수 없습니다.'
        );
      }

      return this.enterFirebaseProfile(
        account,
        user
      );
    }catch(error){
      this.message(
        error?.message||
        '새 계정을 만들지 못했습니다.',
        'error'
      );
      return false;
    }finally{
      if(button)button.disabled=false;
    }
  },
  async switchGoogleAccount(){
    const fb=globalThis.DuelsFirebase;
    const button=document.getElementById('duels3-account-setup-switch-google');

    if(!fb){
      this.message('Firebase 초기화를 기다리는 중입니다.','error');
      return false;
    }

    AuthResolutionUI.setPending(true);
    if(button)button.disabled=true;
    this.message('다른 Google 계정을 선택하는 중입니다.');

    try{
      await fb.signOutCurrent();

      AccountState.current=null;
      localStorage.removeItem(DUELS3_CONFIG.storageKeys.session);
      this.close();
      AccountUI.updateChip();

      const gate=document.getElementById('duels3-account-gate');
      gate?.classList.remove('hidden');
      AccountUI.setMessage('다른 Google 계정으로 로그인하세요.');

      const result=await fb.signInGoogle();

      gate?.classList.add('hidden');
      AccountUI.setMessage('');
      await this.afterGoogleLogin(result);
      AuthResolutionUI.resolve();
      return true;
    }catch(error){
      const code=String(error?.code||'');
      if(
        code==='auth/popup-closed-by-user'||
        code==='auth/cancelled-popup-request'
      ){
        AccountUI.setMessage('Google 계정 선택이 취소되었습니다.');
      }else{
        AccountUI.setMessage(
          error?.message||'Google 계정 변경에 실패했습니다.',
          'error'
        );
      }

      document.getElementById('duels3-account-gate')?.classList.remove('hidden');
      AuthResolutionUI.resolve();
      return false;
    }finally{
      if(button)button.disabled=false;
    }
  },
  bind(){
    document.getElementById('duels3-account-setup-switch-google')?.addEventListener('click',()=>this.switchGoogleAccount());
    document.getElementById('duels3-new-account-confirm')?.addEventListener('click',()=>this.createNew());
    document.getElementById('duels3-new-account-nickname')?.addEventListener('keydown',event=>{
      if(event.key==='Enter')this.createNew();
    });
  }
};
