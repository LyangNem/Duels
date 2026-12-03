

const ProfileCharacterImageService=Object.freeze({
  source(characterId,{masterX=false,layer=null}={}){
    const id=String(characterId||'').trim();
    return id?`${PROFILE_CHARACTER_IMAGE_BASE}${masterX?'master-x/':''}${id}${masterX&&layer?'-'+layer:''}.png`:'';
  }
});