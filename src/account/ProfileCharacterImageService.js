

const ProfileCharacterImageService=Object.freeze({
  usesDefaultArt(account,characterId){
    return (account?.profile?.aceDefaultArt??account?.aceDefaultArt)?.[characterId]!==false;
  },
  source(characterId,{masterX=false,layer=null}={}){
    const id=String(characterId||'').trim();
    return id?`${PROFILE_CHARACTER_IMAGE_BASE}${masterX?'master-x/':''}${id}${masterX&&layer?'-'+layer:''}.png`:'';
  }
});