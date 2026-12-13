import { useState } from 'react';
import { BookOpen, Check, Headphones, RotateCcw } from '../vendor/lucide';
import { practiceTasks } from '../data/practice';
import type { LesenHoerenTask, Progress } from '../types';
import { AudioButton, SectionHeading, Tabs } from './Shared';

type QuizResult = Progress['quizzes'][string];

export function Practice({ results, onSave }: { results: Progress['quizzes']; onSave: (id: string, result: QuizResult) => void }) {
  const [mode, setMode] = useState<LesenHoerenTask['mode']>('lesen');
  const [selected, setSelected] = useState('');
  const choices = practiceTasks.filter(task => task.mode === mode);
  const task = choices.find(task => task.id === selected) ?? choices[0];
  return <>
    <SectionHeading title="Lesen & Hören" subtitle="Розбери оголошення, листи та короткі розмови з повсякденного життя." />
    <Tabs items={[{ id: 'lesen', title: 'Lesen · Читання' }, { id: 'hoeren', title: 'Hören · Аудіювання' }]} value={mode} onChange={setMode} label="Вид вправи" />
    <div className="work-grid">
      <aside className="glass panel task-list">
        <h2>Мінітести</h2>
        {choices.map(item => <button key={item.id} lang="de" className={item.id === task.id ? 'active' : ''} aria-pressed={item.id === task.id} onClick={() => setSelected(item.id)}>
          {item.title}<span className="tag">{item.level}{results[item.id] && <Check size={12} />}</span>
        </button>)}
      </aside>
      <Quiz key={task.id} task={task} saved={results[task.id]} onSave={result => onSave(task.id, result)} />
    </div>
  </>;
}

function Quiz({ task, saved, onSave }: { task: LesenHoerenTask; saved?: QuizResult; onSave: (result: QuizResult) => void }) {
  const [answers, setAnswers] = useState<number[]>(saved?.answers ?? []);
  const [checked, setChecked] = useState(Boolean(saved));
  const [showTranscript, setShowTranscript] = useState(false);
  const score = task.questions.filter((question, index) => question.answer === answers[index]).length;
  const Icon = task.mode === 'lesen' ? BookOpen : Headphones;

  return <article className="glass panel exercise">
    <div className="panel-title"><div className="flex items-center gap-3"><span className="module-icon amber"><Icon size={21} /></span><div>
      <span className="eyebrow">{task.level} · {task.mode === 'lesen' ? 'LESEN' : 'HÖREN'}</span><h2 lang="de">{task.title}</h2></div></div></div>
    {task.mode === 'lesen' ? <p className="soft-panel prompt" lang="de">{task.passage}</p> : <div className="soft-panel flex flex-col gap-3 items-start">
      <AudioButton text={task.passage}>Прослухати завдання</AudioButton>
      <button className="text-button" onClick={() => setShowTranscript(!showTranscript)} aria-expanded={showTranscript}>{showTranscript ? 'Приховати транскрипт' : 'Показати транскрипт'}</button>
      {showTranscript && <p lang="de">{task.passage}</p>}
    </div>}
    {task.questions.map((question, index) => <fieldset className="quiz-question" key={question.prompt} lang="de">
      <legend>{index + 1}. {question.prompt}</legend>
      {question.options.map((option, optionIndex) => <label key={option} className={'quiz-option' + (checked && question.answer === optionIndex ? ' correct' : checked && answers[index] === optionIndex ? ' incorrect' : '')}>
        <input type="radio" name={task.id + '-' + index} checked={answers[index] === optionIndex} disabled={checked}
          onChange={() => { const next = [...answers]; next[index] = optionIndex; setAnswers(next); }} />
        {option}
      </label>)}
      {checked && <p className="muted text-sm">{question.explanation}</p>}
    </fieldset>)}
    <div className="flex flex-wrap gap-3 items-center">
      {checked ? <><strong role="status">{score} / {task.questions.length} правильних</strong>
        <button className="button secondary" onClick={() => { setAnswers([]); setChecked(false); setShowTranscript(false); }}><RotateCcw size={16} /> Пройти ще раз</button></>
        : <button className="button primary" disabled={!task.questions.every((_, index) => answers[index] !== undefined)}
          onClick={() => { setChecked(true); onSave({ answers, score }); }}><Check size={17} /> Перевірити відповіді</button>}
    </div>
  </article>;
}
