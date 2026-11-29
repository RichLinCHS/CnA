'use client';
import DialoguePractice from './DialoguePractice';
import { useInstructions } from './Instructions';
import type { Speak } from '../lib/audio';
import type { Card } from '../lib/schema';
import type { Lesson } from '../lib/chat-schema';
import LearningCard from './LearningCard';
export type CardActions = { favorites: Card[]; onSave: (card: Card) => void; onSpeak: Speak };
export default function LessonView({ lesson, favorites, onSave, onSpeak }: CardActions & { lesson: Lesson }) {
  const { t, language } = useInstructions();
  const card = (value: Card, key: string) => <LearningCard key={key} card={value} saved={favorites.some(f => f.english.toLowerCase() === value.english.toLowerCase())} onSave={onSave} onSpeak={onSpeak}/>;
  return <div><h3 className="text-lg font-bold">{lesson.title}</h3><p className="hint">{lesson.sentences.length} {t("practice sentences","个实用句子")}</p>{lesson.sentences.map((s, i) => card(s, `sentence-${i}`))}<h3 className="mt-6 text-lg font-bold">{t("Complete sample dialogues","完整示例对话")}</h3>{lesson.dialogues.map((dialogue, i) => <DialoguePractice key={i} dialogue={dialogue} favorites={favorites} onSave={onSave} onSpeak={onSpeak}/>)}</div>;
}
