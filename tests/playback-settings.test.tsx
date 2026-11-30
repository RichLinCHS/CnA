import React,{useState} from 'react';
import {act,create,type ReactTestRenderer} from 'react-test-renderer';
import {afterEach,expect,it,vi} from 'vitest';
import {PlaybackSettings} from '../components/PlaybackSettings';
import LearningCard from '../components/LearningCard';
import {anchorCard} from '../lib/phonetic-anchors';
const card={english:'I ate a lot for lunch',soundAlike:'爱 特 呢 劳 特 伦奇',translation:'我午餐吃了好多',ipa:'/aɪ eɪt ə lɑt fər lʌntʃ/',limitations:['提示']};
afterEach(()=>vi.unstubAllGlobals());
it('preserves all six words of the reported sentence, including ate and for',()=>{
 const fixed=anchorCard(card);expect(fixed.soundAlike).toBe('爱 诶特 呃 拉特 弗尔 兰吃');expect(fixed.ipa).toBe(card.ipa);expect(anchorCard(fixed)).toEqual(fixed);
});
it('shares the selected speed across cards and all three audio buttons',async()=>{
 vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT',true);const speak=vi.fn();let view:ReactTestRenderer;
 function Harness(){const [rate,setRate]=useState(1);return <PlaybackSettings.Provider value={{rate,setRate}}><LearningCard card={card} saved={false} onSave={()=>{}} onSpeak={speak}/><LearningCard card={{...card,english:'Hello'}} saved={false} onSave={()=>{}} onSpeak={speak}/></PlaybackSettings.Provider>;}
 await act(async()=>{view=create(<Harness/>);});
 await act(async()=>view!.root.findAllByType('select')[0].props.onChange({target:{value:'0.25'}}));
 expect(view!.root.findAllByType('select').map(s=>s.props.value)).toEqual([0.25,0.25]);
 for(const b of view!.root.findAllByType('button').filter(b=>b.props['aria-label']?.startsWith('Listen to')))await act(async()=>b.props.onClick());
 expect(speak).toHaveBeenCalledTimes(13);expect(speak).toHaveBeenCalledWith('ate',0.25);expect(speak.mock.calls.every(c=>c[1]===0.25)).toBe(true);
 await act(async()=>view!.unmount());
});

