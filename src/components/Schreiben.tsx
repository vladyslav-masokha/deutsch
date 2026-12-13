import { useRef, useState } from 'react';
import { FileText, ListChecks, Plus } from '../vendor/lucide';
import { letterPhrases, letters } from '../data/letters';
import type { BriefTask } from '../types';
import { CheckItem, SectionHeading, Timer } from './Shared';

export function Schreiben({ drafts, onSave }: {
  drafts: Record<string, string>; onSave: (id: string, value: string) => void;
}) {
  const [selected, setSelected] = useState(letters[0].id);
  const task = letters.find(letter => letter.id === selected) ?? letters[0];
  return <>
    <SectionHeading title="DTZ Schreiben" subtitle="Напиши лист за чотирма Leitpunkte й перевір його структуру." />
    <div className="work-grid">
      <aside className="glass panel task-list">
        <h2>Теми листів</h2>
        {letters.map(letter => <button key={letter.id} lang="de" className={letter.id === selected ? 'active' : ''} aria-pressed={letter.id === selected}
          onClick={() => setSelected(letter.id)}>{letter.title}{drafts[letter.id]?.trim() && <FileText size={15} aria-label="Є чернетка" />}</button>)}
      </aside>
      <LetterEditor key={task.id} task={task} draft={drafts[task.id] ?? ''} save={value => onSave(task.id, value)} />
    </div>
  </>;
}

function LetterEditor({ task, draft, save }: { task: BriefTask; draft: string; save: (value: string) => void }) {
  const field = useRef<HTMLTextAreaElement>(null);
  const [showSample, setShowSample] = useState(false);
  const [overrides, setOverrides] = useState<Record<number, boolean>>({});
  const words = draft.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  const lines = draft.trim().split('\n').map(line => line.trim()).filter(Boolean);
  const salutation = /^(sehr geehrte(?:r)?|guten tag|liebe(?:r)?|hallo)\b/i.test(lines[0] ?? '');
  const closingIndex = lines.findLastIndex(line => /^(mit freundlichen grüßen|freundliche grüße|viele grüße|liebe grüße|herzliche grüße|beste grüße)[,!\s]*$/i.test(line));
  const signature = closingIndex >= 0 && closingIndex < lines.length - 1
    && /^[\p{L}][\p{L}.'’ -]{1,60}$/u.test(lines[closingIndex + 1]);
  const normalized = lines.slice(salutation ? 1 : 0, closingIndex < 0 ? undefined : closingIndex).join(' ').toLocaleLowerCase('de');
  const phrases = letterPhrases[task.register];
  const greeting = task.id === 'kurs' ? 'Sehr geehrte Frau Weber,' : task.id === 'wohnung' ? 'Sehr geehrter Herr Keller,' : phrases[0][1];

  function insert(text: string, type: string) {
    const input = field.current;
    const start = input?.selectionStart ?? draft.length;
    const end = input?.selectionEnd ?? start;
    const before = draft.slice(0, start);
    const after = draft.slice(end);
    const prefix = before && !/\s$/.test(before) ? (type === 'Завершення' ? '\n\n' : ' ') : '';
    const suffix = type === 'Звертання' ? '\n\n' : type === 'Завершення' ? '\n' : ' ';
    const insertion = prefix + text + suffix;
    save(before + insertion + after);
    requestAnimationFrame(() => { input?.focus(); input?.setSelectionRange(start + insertion.length, start + insertion.length); });
  }

  return <article className="glass panel exercise">
    <div className="panel-title">
      <div className="flex items-center gap-3"><span className="module-icon cyan"><FileText size={21} /></span><div><span className="eyebrow">{task.register === 'Sie' ? 'FORMELL · SIE' : 'PERSÖNLICH · DU'}</span><h2 lang="de">{task.title}</h2></div></div>
      <Timer seconds={1800} />
    </div>
    <div className="soft-panel" lang="de"><p className="prompt">{task.scenario}</p><ol className="numbered">{task.points.map(point => <li key={point.label}>{point.label}</li>)}</ol></div>
    <label className="field">Твій лист
      <textarea lang="de" ref={field} rows={11} value={draft} onChange={event => save(event.target.value)} placeholder="Schreibe hier deinen Brief …" />
    </label>
    <div className="flex flex-wrap justify-between gap-2 text-sm"><span role="status" className={words >= 80 && words <= 100 ? 'good-text' : 'muted'}>{words} слів · тренувальна ціль 80–100</span><span className="muted">Автозбереження чернетки</span></div>
    <div>
      <h3>Redemittel-Assistent</h3>
      <div className="phrases">{phrases.map(([label, sample], index) => {
        const phrase = index === 0 ? greeting : sample;
        return <button className="phrase" key={label} type="button" onClick={() => insert(phrase, label)}><Plus size={15} /><span><strong>{label}</strong> <span lang="de">{phrase}</span></span></button>;
      })}</div>
    </div>
    <div className="soft-panel">
      <h3 className="flex items-center gap-2"><ListChecks size={18} /> Перевірка структури</h3>
      <p className="muted text-sm">Пункти позначаються за ключовими словами. Перечитай лист і за потреби скоригуй позначки.</p>
      <ul className="check-list">
        <CheckItem ok={salutation}>Звертання на початку</CheckItem>
        {task.points.map((point, index) => <li key={point.label}><label className="check-choice" lang="de">
          <input type="checkbox" checked={overrides[index] ?? point.clues.some(clue => normalized.includes(clue))} onChange={event => setOverrides({ ...overrides, [index]: event.target.checked })} />
          {point.label}
        </label></li>)}
        <CheckItem ok={closingIndex >= 0}>Формула прощання</CheckItem>
        <CheckItem ok={signature}>Підпис після прощання</CheckItem>
        <CheckItem ok={words >= 80}>Щонайменше 80 слів</CheckItem>
      </ul>
    </div>
    <button className="button secondary w-fit" aria-expanded={showSample} onClick={() => setShowSample(!showSample)}>Порівняти зі зразком B1</button>
    {showSample && <div className="compare-grid">
      <div className="soft-panel"><h3>Твій лист</h3><p className="preserve-lines" lang="de">{draft || '—'}</p></div>
      <div className="soft-panel"><h3>Зразок B1</h3><p className="preserve-lines" lang="de">{task.sample}</p></div>
    </div>}
  </article>;
}
