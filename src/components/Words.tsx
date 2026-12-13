import { useState } from 'react';
import { BookOpen, Check, Plus, Search, Shuffle } from '../vendor/lucide';
import type { FormEvent } from 'react';
import type { Article, Level, WordItem } from '../types';
import { AudioButton, SectionHeading, SpeechInput, Tabs } from './Shared';

const levels: Level[] = ['A1', 'A2', 'B1'];
const normalize = (value: string) => value.trim().toLocaleLowerCase('de');
const spokenWords = (value: string) => (normalize(value).normalize('NFC').match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');
const wordLabel = (word: WordItem) => [word.article, word.word].filter(Boolean).join(' ');

export function Words({ words, personal, onAdd, onComplete }: {
  words: WordItem[]; personal: WordItem[]; onAdd: (word: WordItem) => void; onComplete: () => void;
}) {
  const [view, setView] = useState<'list' | 'train'>('list');
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [onlyMine, setOnlyMine] = useState(false);
  const [note, setNote] = useState('');
  const [category, setCategory] = useState('');
  const categories = [...new Set(words.map(word => word.category))].sort();
  const shown = (onlyMine ? personal : words).filter(word =>
    (!level || word.level === level) && (!category || word.category === category)
    && normalize([wordLabel(word), word.translation, word.plural].join(' ')).includes(normalize(search)));

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget).entries());
    const read = (key: string) => String(form[key] ?? '').trim();
    const word = read('word');
    const translation = read('translation');
    const wordCategory = read('category');
    const example = read('example');
    const article = read('article') as Article | '';
    if (!word || !translation || !wordCategory || !example) { setNote('Заповни обов’язкові поля.'); return; }
    if (words.some(item => normalize(item.word) === normalize(word) && item.article === (article || undefined))) {
      setNote('Це слово з таким артиклем уже є у словнику.'); return;
    }
    onAdd({ id: crypto.randomUUID(), word, translation, category: wordCategory, example, article: article || undefined, plural: read('plural') || undefined, level: read('level') as Level });
    setLevel(''); setCategory(''); setSearch(''); setOnlyMine(true); setFormOpen(false);
    setNote('Слово додано до словника.');
  }

  return <>
    <SectionHeading title="Мій словник" subtitle="Збирай лексику A1–B1 і використовуй нові слова у власних реченнях." />
    <Tabs items={[{ id: 'list', title: 'Wortschatz · Словник' }, { id: 'train', title: 'Shadowing · Вимова' }]} value={view} onChange={setView} label="Режим словника" />
    {view === 'train' ? <Shadowing words={words} onComplete={onComplete} /> : <div className="glass panel exercise">
      <div className="panel-title"><h2 className="flex items-center gap-2"><BookOpen size={22} /> Wortschatz</h2>
        <button className="button primary" onClick={() => { setFormOpen(!formOpen); setNote(''); }} aria-expanded={formOpen}><Plus size={17} /> {formOpen ? 'Закрити форму' : 'Додати слово'}</button>
      </div>
      {note && <p role="status" className={formOpen ? 'error-text' : 'good-text'}>{note}</p>}
      {formOpen && <form className="soft-panel form-grid" onSubmit={add}>
        <label className="field">Слово<input name="word" required maxLength={100} lang="de" /></label>
        <label className="field">Переклад<input name="translation" required maxLength={150} /></label>
        <label className="field">Артикль<select name="article"><option value="">Без артикля</option><option>der</option><option>die</option><option>das</option></select></label>
        <label className="field">Множина<input name="plural" maxLength={100} lang="de" /></label>
        <label className="field">Категорія<input name="category" list="categories" required maxLength={45} /><datalist id="categories">{categories.map(item => <option key={item} value={item} />)}</datalist></label>
        <label className="field">Рівень<select name="level">{levels.map(item => <option key={item}>{item}</option>)}</select></label>
        <label className="field form-wide">Приклад<textarea rows={2} name="example" required maxLength={300} lang="de" /></label>
        <button className="button primary w-fit" type="submit"><Check size={17} /> Зберегти слово</button>
      </form>}
      <div className="filters">
        <label className="search"><Search size={17} /><span className="sr-only">Пошук слова</span><input placeholder="Знайти слово або переклад" value={search} onChange={event => setSearch(event.target.value)} /></label>
        <select aria-label="Рівень слова" value={level} onChange={event => setLevel(event.target.value)}><option value="">Усі рівні</option>{levels.map(item => <option key={item}>{item}</option>)}</select>
        <select aria-label="Категорія слова" value={category} onChange={event => setCategory(event.target.value)}><option value="">Усі категорії</option>{categories.map(item => <option key={item}>{item}</option>)}</select>
        <label className="check-choice"><input type="checkbox" checked={onlyMine} onChange={event => setOnlyMine(event.target.checked)} /> Лише мої слова</label>
      </div>
      <p className="muted text-sm" role="status">Знайдено: {shown.length}</p>
      <div className="word-grid">{!shown.length && <p className="muted">Слів за цими фільтрами немає.</p>}{shown.map(word => <article className="word-card" key={word.id}>
        <div className="flex items-start justify-between gap-2"><div lang="de"><h3>{word.article && <span className={'article-' + word.article}>{word.article} </span>}{word.word}</h3>
          {word.plural && <small className="muted">Plural: {word.plural}</small>}</div><AudioButton text={wordLabel(word)} /></div>
        <p>{word.translation}</p><div className="word-example"><p className="muted text-sm" lang="de">{word.example}</p><AudioButton text={word.example} /></div><span className="tag">{word.level} · {word.category}</span>
      </article>)}</div>
    </div>}
  </>;
}

function pickWords(words: WordItem[], count: number) {
  const pool = [...words];
  return Array.from({ length: Math.min(count, pool.length) }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
}

function Shadowing({ words, onComplete }: { words: WordItem[]; onComplete: () => void }) {
  const [count, setCount] = useState(3);
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState(() => pickWords(words, 3));
  const [answer, setAnswer] = useState('');
  const [repetition, setRepetition] = useState('');
  const [comparison, setComparison] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const [own, setOwn] = useState(false);
  const personal = words.filter(word => !word.id.startsWith('noun-') && !word.id.startsWith('expression-'));

  function shuffle() {
    const ownWord = own ? pickWords(personal, 1) : [];
    setPick([...ownWord, ...pickWords(words.filter(word => word.id !== ownWord[0]?.id), count - ownWord.length)]);
    setAnswer('');
    setRepetition('');
    setComparison(null);
    setDone(false);
    setRound(round + 1);
  }

  return <article className="glass panel exercise">
    <div><h2>Shadowing і конструктор речень</h2><p className="muted">Прослухай зразок і повтори його. Потім склади та промов своє речення з дібраними словами.</p></div>
    <div className="flex flex-wrap gap-3 items-center">
      <label className="field">Слів у вправі<select value={count} onChange={event => setCount(Number(event.target.value))}><option value={2}>2 слова</option><option value={3}>3 слова</option></select></label>
      <label className="check-choice"><input type="checkbox" checked={own} disabled={!personal.length} onChange={event => setOwn(event.target.checked)} /> Додати моє слово</label>
      <button className="button secondary" onClick={shuffle}><Shuffle size={17} /> Нові слова</button>
    </div>
    <div className="phrases">{pick.map(word => <div className="phrase" key={word.id} lang="de">
      <span>{word.article && <span className={'article-' + word.article}>{word.article} </span>}{word.word}</span><AudioButton text={wordLabel(word)} />
    </div>)}</div>
    <div className="soft-panel"><h3>Зразок для повторення</h3><p lang="de">{pick[0].example}</p><AudioButton text={pick[0].example}>Прослухати зразок</AudioButton></div>
    <div className="soft-panel shadowing-input">
      <SpeechInput key={'repeat-' + round} value={repetition} onChange={value => {
        setRepetition(value);
        setComparison(null);
      }} label="Повтори речення зі зразка" />
      <button className="button secondary w-fit" disabled={!spokenWords(repetition)}
        onClick={() => setComparison(spokenWords(repetition) === spokenWords(pick[0].example))}>Зіставити зі зразком</button>
      {comparison !== null && <p role="status" className={comparison ? 'good-text' : 'error-text'}>
        {comparison ? 'Текст збігається зі зразком.' : 'Текст відрізняється від зразка. Прослухай його ще раз і повтори.'}
      </p>}
    </div>
    <SpeechInput key={round} value={answer} onChange={setAnswer} label="Твоє речення" />
    <button className="button primary w-fit" disabled={!answer.trim() || done} onClick={() => { setDone(true); onComplete(); }}><Check size={17} />{done ? 'Вправу виконано' : 'Завершити вправу'}</button>
  </article>;
}
