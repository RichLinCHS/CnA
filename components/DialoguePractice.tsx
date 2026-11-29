'use client';
import {useState} from 'react';
import type {Lesson} from '../lib/chat-schema';
import type {CardActions} from './LessonView';
import LearningCard from './LearningCard';
import Dictation from './Dictation';
import {useInstructions} from './Instructions';
import {simplified} from '../lib/chinese';

export default function DialoguePractice({dialogue,favorites,onSave,onSpeak}:CardActions & {dialogue:Lesson['dialogues'][number]}) {
 const {t}=useInstructions();
 const [open,setOpen]=useState(false);
 const [step,setStep]=useState(0);
 const [selected,setSelected]=useState(0);
 const [draft,setDraft]=useState('');
 const [attempts,setAttempts]=useState<Record<number,string>>({});
 const [hint,setHint]=useState(true);
 const line=dialogue.exchanges[selected];
 function select(index:number){setSelected(index);setDraft(attempts[index]??'');}
 return <section className="mt-5 rounded-2xl border border-indigo-100 bg-white p-4">
  <button type="button" className="secondary w-full text-left" aria-expanded={open} onClick={()=>setOpen(!open)}>💬 {simplified(dialogue.title)} · {t('Open conversation','打开对话')}</button>
  {open&&<div className="mt-4">
   <p className="hint">{t('Guided conversation • Tap a message to listen and practice. Reveal the next message when you are ready.','引导式对话 · 点击消息即可听读和练习，准备好后查看下一条。')}</p>
   <div className="flex flex-wrap gap-2 text-sm">{[...new Set(dialogue.exchanges.map(e=>e.speaker))].map(s=><span key={s} className="rounded-full bg-indigo-50 px-3 py-1">{simplified(s)}</span>)}</div>
   <div className="my-4 space-y-3" role="log" aria-label={t('Practice conversation','练习对话')}>
    {dialogue.exchanges.slice(0,step+1).map((entry,i)=><div key={i} className={i%2?'ml-6 text-right':'mr-6'}>
     <button type="button" aria-pressed={selected===i} onClick={()=>select(i)} className={`w-full rounded-2xl border p-3 text-left ${selected===i?'border-indigo-500 bg-indigo-50':'border-slate-200 bg-slate-50'}`}><span className="block text-xs font-bold text-indigo-600">{simplified(entry.speaker)}</span><span className="block mt-1">{entry.card.english}</span><span className="block mt-1 text-sm text-slate-600">{simplified(entry.card.translation)}</span></button>
     {attempts[i]&&<p className="mt-1 text-sm text-slate-600">{t('Your practice: ','你的练习：')}{attempts[i]}</p>}
    </div>)}
   </div>
   <div className="flex flex-wrap justify-center gap-2"><button type="button" className="secondary" disabled={step===0} onClick={()=>{setStep(step-1);select(step-1);}}>← {t('Previous','上一条')}</button><span className="self-center">{step+1} / {dialogue.exchanges.length}</span><button type="button" className="primary" disabled={step===dialogue.exchanges.length-1} onClick={()=>{setStep(step+1);select(step+1);}}>{t('Next message','下一条')} →</button></div>
   <div className="mt-5"><h4 className="font-bold">{t('Practice this message','练习这条消息')} · {simplified(line.speaker)}</h4><button type="button" className="secondary mt-2" onClick={()=>onSpeak(line.card.english,0.7)}>{t('🔊 Listen slowly','🔊 慢速听英语')}</button> <button type="button" className="secondary mt-2" aria-expanded={hint} onClick={()=>setHint(!hint)}>{hint?t('Hide pronunciation hints','隐藏发音提示'):t('Show pronunciation hints','显示发音提示')}</button>
    {hint&&<LearningCard card={line.card} saved={favorites.some(f=>f.english.toLowerCase()===line.card.english.toLowerCase())} onSave={onSave} onSpeak={onSpeak}/>}
    <Dictation key={selected} language="en-US" disabled={false} onText={setDraft} maxLength={300}/>
    <label className="mt-2 block">{t('Your spoken or typed practice','你的口述或打字练习')}<textarea value={draft} maxLength={300} onChange={e=>setDraft(e.target.value)} /></label>
    <button type="button" className="secondary" disabled={!draft.trim()} onClick={()=>{setAttempts({...attempts,[selected]:draft.trim()});onSpeak(draft.trim(),0.7);}}>{t('Listen to my practice text','听我的练习文字')}</button>
    <p className="hint">{t('Speech recognition provides a transcript, not a pronunciation score. Your practice text stays in this session. This guided dialogue follows the saved script; use Practice Conversation in AI Tutor for free replies.','语音识别只提供文字，不评判发音。练习文字仅保留在当前练习中。本模式按示例对话逐句练习；自由回复请使用 AI 老师的“练习对话”。')}</p>
   </div>
  </div>}
 </section>;
}
