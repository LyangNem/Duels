

const FirebaseAccountPersistenceService=Object.freeze({
  async save(account=AccountState.current){
    if(!account||account.isGuest)return account;
    if(account.firebaseAccount!==true){
      throw new Error('Google 계정으로 로그인한 뒤 저장할 수 있습니다.');
    }
    const profile=await FirebaseProfilePersistenceService.save(account);
    const next={
      ...profile,
      characterRecords:{...(account.characterRecords||{})},
      characterStats:{...(account.characterStats||{})}
    };
    if(AccountState.current===account||AccountState.current?.firebaseUid===next?.firebaseUid){
      AccountState.current=next;
      AccountUI.updateChip();
    }
    return next;
  }
});