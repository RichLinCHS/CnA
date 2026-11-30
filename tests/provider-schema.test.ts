import {expect,it} from 'vitest';
import {constrainPronunciationSchema,soundAlikePattern} from '../lib/server/provider-schema';
it('constrains nested cards and the repair array without mutating the original schema',()=>{
 const schema={properties:{lesson:{properties:{sentences:{items:{properties:{soundAlike:{type:'string'},translation:{type:'string'}}}}}},soundAlikes:{items:{type:'string'}}}};
 const result=constrainPronunciationSchema(schema) as typeof schema;
 expect(result.properties.lesson.properties.sentences.items.properties.soundAlike).toHaveProperty('pattern',soundAlikePattern);
 expect(result.properties.soundAlikes.items).toHaveProperty('pattern',soundAlikePattern);
 expect(schema.properties.soundAlikes.items).not.toHaveProperty('pattern');
 expect(result.properties.lesson.properties.sentences.items.properties.translation).not.toHaveProperty('pattern');
});
it('blocks the scripts that escaped the repair request',()=>{
 const pattern=new RegExp(soundAlikePattern,'u');
 expect(pattern.test('爱 诶特 呃 拉特 弗尔 兰吃')).toBe(true);
 for(const text of ['哈ย','哈잉','哈ポ','哈ɪ','哈a','哈\u0301'])expect(pattern.test(text)).toBe(false);
});
