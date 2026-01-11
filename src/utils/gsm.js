

export const defaultGSM = "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà ";

export const extended = "^{}[]~\\";

export function isUnicode(text){
 
  for (let ch of text){
    if (!defaultGSM.includes(ch) && !extended.includes(ch)) return true;
  }
  return false;
}

export function countChars(text){
 
  let c = 0;
  for (let ch of text){
    if (extended.includes(ch)) c += 2; else c += 1;
  }
  return c;
}

export function calculateParts(text){
  const unicode = isUnicode(text);
  const chars = countChars(text);

  if (chars === 0) {
    return { encoding: 'GSM', chars: 0, parts: 0, singleLimit: 160, concatPer: 153 };
  }

  const singleLimit = unicode ? 70 : 160;
  const concatPer = unicode ? 67 : 153;
  const parts = chars <= singleLimit ? 1 : Math.ceil(chars / concatPer);

  return { encoding: unicode ? 'Unicode' : 'GSM', chars, parts, singleLimit, concatPer };
}

