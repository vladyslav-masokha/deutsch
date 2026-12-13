import { Check, Circle, Clock3, Mic, Pause, Play, RotateCcw, Square, Volume2 } from '../vendor/lucide';
import type { ReactNode } from 'react';
import { useRecognition, useSynthesis, useTimer } from '../hooks';

export function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return <header className="section-heading"><span className="eyebrow">DTZ STUDIO</span><h1>{title}</h1><p>{subtitle}</p></header>;
}

export function Tabs<T extends string | number>({ items, value, onChange, label }: {
  items: { id: T; title: string }[]; value: T; onChange: (value: T) => void; label: string;
}) {
  return <div className="tabs" role="group" aria-label={label}>{items.map(item =>
    <button key={item.id} className={value === item.id ? 'selected' : ''} aria-pressed={value === item.id}
      onClick={() => onChange(item.id)}>{item.title}</button>)}</div>;
}

export function Timer({ seconds }: { seconds: number }) {
  const timer = useTimer(seconds);
  const display = [Math.floor(timer.remaining / 60), timer.remaining % 60].map(value => String(value).padStart(2, '0')).join(':');
  return <div className="timer-wrap">
    <div className={'timer' + (timer.remaining === 0 ? ' expired' : '')}>
      <Clock3 size={17} /><span role="timer" aria-label="Залишок часу">{display}</span>
      <button className="icon-btn" onClick={timer.toggle} disabled={!timer.remaining} aria-label={timer.running ? 'Призупинити таймер' : 'Запустити таймер'}>
        {timer.running ? <Pause size={15} /> : <Play size={15} />}
      </button>
      <button className="icon-btn" onClick={timer.reset} aria-label="Скинути таймер"><RotateCcw size={15} /></button>
    </div>
    {timer.remaining === 0 && <span className="error-text" role="status">Час вийшов</span>}
  </div>;
}

export function AudioButton({ text, children }: { text: string; children?: ReactNode }) {
  const voice = useSynthesis();
  return <div className="audio-control">
    <button className={children ? 'button secondary' : 'icon-btn'} type="button" aria-label={voice.playing ? 'Зупинити озвучування' : typeof children === 'string' ? children : 'Озвучити німецькою'} aria-pressed={voice.playing}
      onClick={() => voice.playing ? voice.stop() : voice.play(text)}>{voice.playing ? <Square size={16} /> : <Volume2 size={17} />}{children}</button>
    {voice.error && <small className="error-text" role="alert">{voice.error}</small>}
  </div>;
}

export function SpeechInput({ value, onChange, label = 'Твоя відповідь' }: {
  value: string; onChange: (value: string) => void; label?: string;
}) {
  const mic = useRecognition(onChange);
  return <div className="flex flex-col gap-3">
    <div className="flex flex-wrap items-center gap-3">
      <button className={'button ' + (mic.listening ? 'recording' : 'primary')} type="button" onClick={mic.toggle} disabled={!mic.supported}>
        {mic.listening ? <Square size={16} /> : <Mic size={17} />}{mic.listening ? 'Зупинити запис' : 'Почати говорити'}
      </button>
      <span className="muted text-sm" role="status">{mic.listening ? 'Слухаю…' : 'Розпізнавання · Deutsch'}</span>
    </div>
    {(!mic.supported || mic.error) && <small className="error-text" role="alert">{mic.error || 'Браузер не підтримує розпізнавання мовлення. Введи відповідь вручну.'}</small>}
    <label className="field">{label}
      <textarea lang="de" rows={4} value={value} onChange={event => onChange(event.target.value)} placeholder="Hier erscheint deine Antwort …" />
    </label>
  </div>;
}

export function CheckItem({ ok, children }: { ok: boolean; children: ReactNode }) {
  return <li className={'check-item' + (ok ? ' check-ok' : '')}>{ok ? <Check size={17} /> : <Circle size={13} />}
    <span className="sr-only">{ok ? 'Позначено: ' : 'Не позначено: '}</span>{children}
  </li>;
}
