import { useState } from 'react';
import { ArrowRight, Check, Image, MessageCircle, Mic, UsersRound } from '../vendor/lucide';
import { picturePhrases, planningPhrases, speakingTasks } from '../data/speaking';
import type { SprechenTask } from '../types';
import { AudioButton, SectionHeading, SpeechInput, Tabs, Timer } from './Shared';

const parts = [
  { id: 1, title: 'Teil 1 · Про себе', icon: Mic },
  { id: 2, title: 'Teil 2 · Фото й досвід', icon: Image },
  { id: 3, title: 'Teil 3 · Планування', icon: UsersRound },
] as const;
type Part = SprechenTask['part'];

export function Sprechen({ done, onComplete }: { done: string[]; onComplete: (id: string) => void }) {
  const [part, setPart] = useState<Part>(1);
  const [selected, setSelected] = useState('');
  const choices = speakingTasks.filter(task => task.part === part);
  const task = choices.find(item => item.id === selected) ?? choices[0];
  const next = choices[choices.indexOf(task) + 1];
  function advance() {
    if (next) setSelected(next.id);
    else if (part < 3) setPart(part === 1 ? 2 : 3);
  }

  return <>
    <SectionHeading title="DTZ Sprechen" subtitle="Представся, опиши фото й домовся з партнером німецькою." />
    <Tabs items={parts.map(item => ({ ...item }))} value={part} onChange={setPart} label="Частини усного тренування" />
    <div className="work-grid">
      <aside className="glass panel task-list">
        <h2>Теми</h2>
        {choices.map(item => <button key={item.id} lang="de" className={item.id === task.id ? 'active' : ''} aria-pressed={item.id === task.id} onClick={() => setSelected(item.id)}>
          {item.title}{done.includes(item.id) && <Check size={16} aria-label="Виконано" />}
        </button>)}
      </aside>
      <SpeakingExercise key={task.id} task={task} done={done.includes(task.id)} onComplete={() => onComplete(task.id)} onNext={next || part < 3 ? advance : undefined} />
    </div>
  </>;
}

function SpeakingExercise({ task, done, onComplete, onNext }: { task: SprechenTask; done: boolean; onComplete: () => void; onNext?: () => void }) {
  const [response, setResponse] = useState('');
  const [showSample, setShowSample] = useState(false);
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [dialogue, setDialogue] = useState<string[]>([]);
  const step = dialogue.length;
  const Icon = parts[task.part - 1].icon;
  const canComplete = task.part === 3 ? step === 4 : response.trim().length > 0;

  return <article className="glass panel exercise">
    <div className="panel-title">
      <div className="flex items-center gap-3"><span className="module-icon violet"><Icon size={21} /></span><div><span className="eyebrow">TEIL {task.part}</span><h2 lang="de">{task.title}</h2></div></div>
      <Timer seconds={task.part === 3 ? 180 : 120} />
    </div>
    <p className="prompt" lang="de">{task.prompt}</p>
    {task.part === 2 && <div role="img" aria-label={task.title} className="scene-photo"
      style={{ backgroundPosition: (task.photo % 3) * 50 + '% ' + Math.floor(task.photo / 3) * 100 + '%' }} />}
    {task.part !== 3 && <SpeechInput value={response} onChange={setResponse} />}
    {task.part === 3 && <>
      <ol className="planning-list" lang="de">{task.points.map((point, index) =>
        <li className={index === step ? 'current' : ''} key={point}><span>{index < step ? <Check size={15} /> : index + 1}</span>{point}</li>)}</ol>
      <p className="muted text-sm">Відповідай на кожен пункт. Після твоєї репліки з’явиться заготовлена відповідь партнера.</p>
      {dialogue.map((line, index) => <div className="dialogue" key={task.points[index]} lang="de">
        <p><strong>Du:</strong> {line}</p>
        <div><p><strong>Partner:</strong> {task.replies[index]}</p><AudioButton text={task.replies[index]} /></div>
      </div>)}
      {step < 4 && <>
        <SpeechInput key={step} value={response} onChange={setResponse} label={'Твоя репліка · пункт ' + (step + 1)} />
        <button className="button secondary w-fit" disabled={!response.trim()} onClick={() => {
          setDialogue([...dialogue, response.trim()]); setResponse('');
        }}><MessageCircle size={17} /> Надіслати репліку</button>
      </>}
    </>}
    {task.part !== 1 && <div><h3>Redemittel</h3><div className="phrases">
      {(task.part === 2 ? picturePhrases : planningPhrases).map(phrase => <div className="phrase" key={phrase} lang="de">{phrase}<AudioButton text={phrase} /></div>)}
    </div></div>}
    {task.part !== 3 && <>
      <div className="flex flex-wrap gap-2">
        <button className="button secondary" onClick={() => setShowFollowUp(!showFollowUp)} aria-expanded={showFollowUp}>Додаткове запитання</button>
        <button className="button secondary" onClick={() => setShowSample(!showSample)} aria-expanded={showSample}>Порівняти зі зразком B1</button>
      </div>
      {showFollowUp && <div className="soft-panel flex flex-wrap items-center gap-3" lang="de">{task.followUp}<AudioButton text={task.followUp} /></div>}
      {showSample && <div className="compare-grid">
        <div className="soft-panel"><h3>Твоя відповідь</h3><p lang="de">{response || '—'}</p></div>
        <div className="soft-panel"><h3>Зразок B1</h3><p lang="de">{task.sample}</p><AudioButton text={task.sample}>Прослухати зразок</AudioButton></div>
      </div>}
    </>}
    <div className="flex flex-wrap items-center gap-3">
      <button className="button primary" disabled={!canComplete || done} onClick={onComplete}><Check size={17} />{done ? 'Виконано' : 'Позначити виконаним'}</button>
      {onNext && <button className="button secondary" onClick={onNext}>Наступна тема <ArrowRight size={17} /></button>}
    </div>
  </article>;
}
