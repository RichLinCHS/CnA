import * as OpenCC from 'opencc-js';
export const simplified = OpenCC.Converter({from:'t',to:'cn'});
export function validSoundAlike(text:string):boolean {
 return /[\u3400-\u9fff]/u.test(text) && /^[\u3400-\u9fff\s，。！？、；：·“”‘’（）,.!?;:'"()\-]+$/u.test(text);
}
