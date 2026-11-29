import {expect,it} from 'vitest';
import {simplified,validSoundAlike} from '../lib/chinese';
import {validatePronunciation} from '../lib/schema';
it('rejects Thai and combining marks from the reported mixed-script output',()=>{
 for(const sound of ['怀 莱夫 搜 迪夫ิค尔特','哈llo','哈\u0301','哈ポ'])expect(validSoundAlike(sound)).toBe(false);
 expect(validSoundAlike('怀 莱夫 搜 迪夫尔特')).toBe(true);
});
it('normalizes both Chinese card fields without changing English or IPA',()=>{
 const card={english:'Hello',soundAlike:'哈囉',translation:'歡迎學習英語',ipa:'/həˈloʊ/',limitations:['提示']};
 validatePronunciation(card);expect(card.translation).toBe('欢迎学习英语');expect(card.soundAlike).toBe(simplified('哈囉'));expect(card.ipa).toBe('/həˈloʊ/');
});
