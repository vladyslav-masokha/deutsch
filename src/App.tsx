import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, BookOpen, CheckCircle2, ChevronRight, Clock3, Headphones, LayoutGrid, Mic, PenLine, Play, Target } from './vendor/lucide';
import { Sprechen } from './components/Sprechen';
import { Schreiben } from './components/Schreiben';
import { Practice } from './components/Practice';
import { Words } from './components/Words';
import { builtInWords } from './data/words';
import { speakingTasks } from './data/speaking';
import { letters } from './data/letters';
import { practiceTasks } from './data/practice';
import { useStored } from './hooks';
import type { Progress, Section, WordItem } from './types';

const modules = [
  { id: 'sprechen', title: 'DTZ Sprechen', nav: 'Sprechen', desc: 'Розповідь про себе, опис фото та діалог із партнером.', meta: '3 частини', icon: Mic, color: 'violet' },
  { id: 'schreiben', title: 'DTZ Schreiben', nav: 'Schreiben', desc: 'Листи за 4 пунктами, підказки та зразки рівня B1.', meta: '30 хв на лист', icon: PenLine, color: 'cyan' },
  { id: 'practice', title: 'Lesen & Hören', nav: 'Lesen & Hören', desc: 'Оголошення, листи та короткі вправи на слух.', meta: '6 мінітестів', icon: Headphones, color: 'amber' },
  { id: 'words', title: 'Мій словник', nav: 'Мій словник', desc: 'Лексика A1–B1, власні слова та тренажер вимови.', meta: 'Словник і вимова', icon: BookOpen, color: 'mint' },
] as const;
const navigation = [{ id: 'overview', nav: 'Огляд', icon: LayoutGrid }, ...modules] as const;
const emptyProgress: Progress = { speaking: [], letters: {}, quizzes: {}, vocabularySessions: 0 };
const normalizeSection = (hash: string): Section => navigation.find(item => item.id === hash.slice(1))?.id ?? 'overview';

export default function App() {
  const [section, setSection] = useState<Section>(() => normalizeSection(location.hash));
  const [progress, setProgress, progressError] = useStored('dtz-studio-progress-v1', emptyProgress);
  const [personal, setPersonal, personalError] = useStored<WordItem[]>('dtz-studio-words-v1', []);

  useEffect(() => {
    const onHashChange = () => {
      setSection(normalizeSection(location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const speakingDone = progress.speaking.length;
  const drafted = Object.values(progress.letters).filter(value => value.trim()).length;
  const quizDone = Object.keys(progress.quizzes).length;
  const metrics = [
    { label: 'Sprechen', amount: speakingDone, total: speakingTasks.length, color: 'violet' },
    { label: 'Schreiben', amount: drafted, total: letters.length, color: 'cyan' },
    { label: 'Lesen & Hören', amount: quizDone, total: practiceTasks.length, color: 'amber' },
  ];
  const sectionName = navigation.find(item => item.id === section)?.nav;
  return <div className="app-shell">
    <a className="skip" href="#main-content" onClick={event => {
      event.preventDefault();
      document.getElementById('main-content')?.focus();
    }}>До вмісту</a>
    <aside className="sidebar">
      <a className="brand" href="#overview">
        <span className="brand-icon"><BookOpen size={22} strokeWidth={2.25} /></span>
        <span><strong>Deutsch<span>lernen.</span></strong><small>DTZ STUDIO</small></span>
      </a>
      <p className="sidebar-label">НАВЧАННЯ</p>
      <nav aria-label="Головна навігація">
        {navigation.map(({ id, nav, icon: Icon }) => <a key={id} href={'#' + id} className={section === id ? 'nav-item active' : 'nav-item'}
          aria-current={section === id ? 'page' : undefined}><Icon size={19} /><span>{nav}</span>{section === id && <ChevronRight className="nav-chevron" size={15} />}</a>)}
      </nav>
      <div className="sidebar-footer">
        <span className="target-icon"><Target size={19} /></span>
        <div><strong>Мета · DTZ B1</strong><small>Рівні A1–B1</small></div>
      </div>
    </aside>
    <div className="main-shell">
      <header className="topbar"><div><span>Моє навчання</span><ChevronRight size={14} /><strong>{sectionName}</strong></div><span className="status-tag"><i /> DTZ · A1–B1</span></header>
      <main className="main-content" id="main-content" tabIndex={-1}>
        {(progressError || personalError) && <p className="error-text soft-panel" role="alert">Браузер заблокував локальне збереження або сховище переповнене. Зміни можуть зникнути після перезавантаження.</p>}
        {section === 'overview' && <>
          <section className="hero glass" aria-labelledby="hero-title">
            <div className="hero-content">
              <div className="hero-tag"><i /> ПІДГОТОВКА ДО DTZ</div>
              <h1 id="hero-title">Німецька <span>для життя.</span></h1>
              <p>Тренуй говоріння, листи, читання й аудіювання для іспиту DTZ та щоденних ситуацій.</p>
              <div className="hero-actions"><a className="button primary" href="#sprechen"><Play size={16} fill="currentColor" /> Почати Sprechen</a>
                <a className="button secondary" href="#schreiben"><PenLine size={17} /> Написати лист</a></div>
            </div>
            <div className="hero-location"><span /> BERLIN, DE</div>
          </section>
          <div className="overview-lower">
            <section aria-labelledby="module-title">
              <div className="block-heading"><div><h2 id="module-title">Модулі навчання</h2><p>Обери, що хочеш потренувати сьогодні.</p></div><ArrowDownRight className="heading-arrow" size={23} /></div>
              <div className="module-grid">
                {modules.map(({ id, title, desc, meta, icon: Icon, color }) => <a href={'#' + id} key={id} className={'module-card glass ' + color}>
                  <div className="flex items-start justify-between"><span className={'module-icon ' + color}><Icon size={22} /></span><ArrowRight className="card-arrow" size={20} /></div>
                  <h3>{title}</h3><p>{desc}</p><small>{id === 'schreiben' && <Clock3 size={13} />}{meta}</small>
                </a>)}
              </div>
            </section>
            <aside className="glass progress-panel" aria-labelledby="progress-title">
              <div className="flex items-center gap-3"><span className="module-icon violet"><Target size={20} /></span><h2 id="progress-title">Твій прогрес</h2></div>
              <p>Виконані вправи та чернетки листів.</p>
              <div className="flex flex-col gap-5">
                {metrics.map(metric => <div key={metric.label} className={'metric ' + metric.color}><div><strong>{metric.label}</strong><span>{metric.amount} / {metric.total}</span></div>
                  <progress value={metric.amount} max={metric.total} aria-label={metric.label} /></div>)}
              </div>
              <div className="progress-note"><CheckCircle2 size={17} /><span>Мої слова <strong>{personal.length}</strong><br />Тренування вимови <strong>{progress.vocabularySessions}</strong></span></div>
            </aside>
          </div>
        </>}
        {section === 'sprechen' && <Sprechen done={progress.speaking} onComplete={id => setProgress(current => current.speaking.includes(id) ? current : { ...current, speaking: [...current.speaking, id] })} />}
        {section === 'schreiben' && <Schreiben drafts={progress.letters} onSave={(id, value) => setProgress(current => ({ ...current, letters: { ...current.letters, [id]: value } }))} />}
        {section === 'practice' && <Practice results={progress.quizzes} onSave={(id, result) => setProgress(current => ({ ...current, quizzes: { ...current.quizzes, [id]: result } }))} />}
        {section === 'words' && <Words words={[...personal, ...builtInWords]} personal={personal} onAdd={word => setPersonal(current => [word, ...current])}
          onComplete={() => setProgress(current => ({ ...current, vocabularySessions: current.vocabularySessions + 1 }))} />}
      </main>
      <footer className="site-footer">© 2026 Vladyslav Masokha</footer>
    </div>
  </div>;
}
