

/* 계정 UI */
const AccountUI = Object.freeze({
  setMessage(text = '', kind = '') {
    const el = document.getElementById('duels3-account-message');
    el.textContent = text;
    el.className = `duels3-account-msg${kind ? ` ${kind}` : ''}`;
  },
  setTab() {
    this.setMessage();
  },
  getGuestIdentity() {
    const key = DUELS3_CONFIG.storageKeys.guestIdentity;
    let id = String(localStorage.getItem(key) || '').trim();
    if (!id) {
      id = (crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`).toLowerCase();
      localStorage.setItem(key, id);
    }
    return id;
  },
  enter(account, mode = 'account') {
    const savedMainCharacterId=
      (
        typeof account.mainCharacterId==='string'&&
        account.mainCharacterId
      )
        ?account.mainCharacterId
        :(
          typeof account.profile?.mainCharacterId==='string'&&
          account.profile.mainCharacterId
            ?account.profile.mainCharacterId
            :null
        );
    const savedMainCharacterExplicit=
      account.mainCharacterExplicit===true||
      account.profile?.mainCharacterExplicit===true;

    account.mainCharacterId=savedMainCharacterId;
    account.mainCharacterExplicit=savedMainCharacterExplicit;
    account.profile={
      ...(account.profile||{}),
      mainCharacterId:savedMainCharacterId,
      mainCharacterExplicit:savedMainCharacterExplicit
    };
    AccountState.current = account;
    if(globalThis.DebugPanel&&!DebugAccessService.canUse(account))DebugPanel.close();
    if(mode === 'firebase') {
      localStorage.setItem(
        DUELS3_CONFIG.storageKeys.session,
        JSON.stringify({
          mode:'firebase',
          firebaseUid:
            account.firebaseUid||
            account.accountId,
          updatedAt:Date.now()
        })
      );
      if(account.firebaseSyncPending!==true){
        FirebaseAccountCacheService.save(
          account,
          {
            uid:
              account.firebaseUid||
              account.accountId
          }
        );
      }
    } else {
      localStorage.setItem(DUELS3_CONFIG.storageKeys.session, JSON.stringify({mode:'guest',updatedAt:Date.now()}));
    }
    document.getElementById('duels3-account-gate').classList.add('hidden');
    this.updateChip();
    requestAnimationFrame(()=>{
      ProfileSettingsUI.render();
      InviteLinkService.consume();

      const prewarmCharacterSelection=()=>{
        if(CharacterCardPortraitService.scheduleAccountArt(AccountState.current))return;
        try{
          Training.renderCharacterCards();
        }catch(_){}
      };

      if('requestIdleCallback' in window){
        requestIdleCallback(
          prewarmCharacterSelection,
          {timeout:1200}
        );
      }else{
        setTimeout(
          prewarmCharacterSelection,
          120
        );
      }
    });
  },
  enterGuest() {
    const id = this.getGuestIdentity();
    this.enter({accountId:`guest-${id}`,displayName:'게스트',isGuest:true,characterRecords:{},characterStats:{},mainCharacterId:null,mainCharacterExplicit:false,profile:{mainCharacterId:null,mainCharacterExplicit:false},permissions:{debugTools:false,accountAdmin:false,rankingAdmin:false}}, 'guest');
  },
  logout() {
    const wasFirebase=AccountState.current?.firebaseAccount===true;
    localStorage.removeItem(DUELS3_CONFIG.storageKeys.session);
    DebugPanel?.close?.();
    AccountState.current = null;
    if(wasFirebase){globalThis.DuelsFirebase?.signOutCurrent?.().catch?.(()=>{});}
    document.getElementById('duels3-account-gate').classList.remove('hidden');
    this.setMessage();
    this.updateChip();
  },
  setSyncState(text='연결됨',state=''){
    const el=
      document.getElementById(
        'duels3-account-sync-state'
      );
    if(!el)return;
    el.textContent=String(text||'');
    if(state)el.dataset.state=state;
    else delete el.dataset.state;
  },
  updateChip() {
    const chip = document.getElementById('duels3-account-chip');
    const user = AccountState.current;
    CharacterCardPortraitService.scheduleAccountArt(user);
    chip.replaceChildren();
    chip.style.display = user ? 'flex' : 'none';
    if (!user) { chip.replaceChildren(); return; }

    const strong = document.createElement('strong');
    strong.textContent = user.isGuest ? '게스트' : (user.displayName || user.accountId);
    chip.appendChild(strong);

    const status = document.createElement('span');
    if (user.isGuest) {
      status.dataset.state = 'guest';
      status.textContent = '레코드 저장 안 됨';
    } else {
      status.id = 'duels3-account-sync-state';
      status.textContent =
        user.firebaseSyncPending===true
          ?'동기화 중'
          :'연결됨';
      if(user.firebaseSyncPending===true){
        status.dataset.state='syncing';
      }
    }
    chip.appendChild(status);

    const logout = document.createElement('button');
    logout.type = 'button';
    logout.textContent = user.isGuest ? '로그인' : '로그아웃';
    logout.addEventListener('click', () => this.logout());
    chip.appendChild(logout);
  },
  async restoreSession() {
    let session = null;
    try { session = JSON.parse(localStorage.getItem(DUELS3_CONFIG.storageKeys.session) || 'null'); } catch (_) {}
    if (session?.mode === 'guest') {
      this.enterGuest();
      return true;
    }
    if(session?.mode && session.mode!=='firebase'){
      localStorage.removeItem(DUELS3_CONFIG.storageKeys.session);
    }
    return false;
  }});