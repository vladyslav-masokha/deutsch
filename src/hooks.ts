import { useEffect, useRef, useState } from 'react';

export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) as T : initial;
    } catch { return initial; }
  });
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setStorageError(false);
    } catch { setStorageError(true); }
  }, [key, value]);
  return [value, setValue, storageError] as const;
}

export function useTimer(total: number) {
  const [remaining, setRemaining] = useState(total);
  const [deadline, setDeadline] = useState<number | null>(null);
  useEffect(() => {
    if (deadline === null) return;
    function tick() {
      const left = Math.max(0, Math.ceil(((deadline ?? 0) - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) setDeadline(null);
    }
    const interval = window.setInterval(tick, 200);
    return () => window.clearInterval(interval);
  }, [deadline]);
  return {
    remaining,
    running: deadline !== null,
    toggle() {
      if (deadline !== null) {
        setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
        setDeadline(null);
      } else if (remaining > 0) {
        setDeadline(Date.now() + remaining * 1000);
      }
    },
    reset() { setDeadline(null); setRemaining(total); },
  };
}

interface RecognitionEvent {
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
const speechWindow = window as Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};
const RecognitionEngine = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;

const recognitionErrors: Record<string, string> = {
  'not-allowed': 'Доступ до мікрофона заблоковано. Дозволь його в налаштуваннях сайту або введи текст вручну.',
  'service-not-allowed': 'Браузер заблокував розпізнавання мовлення. Можна ввести текст вручну.',
  'audio-capture': 'Мікрофон недоступний. Перевір підключення й дозвіл на запис.',
  'no-speech': 'Мовлення не розпізнано. Спробуй ще раз і почни говорити після запуску.',
  network: 'Сервіс розпізнавання недоступний. Перевір з’єднання або введи текст вручну.',
  'language-not-supported': 'Розпізнавання німецької недоступне в цьому браузері.',
};

export function useRecognition(setText: (value: string) => void) {
  const instance = useRef<Recognition | null>(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => () => {
    const current = instance.current;
    instance.current = null;
    if (current) {
      current.onresult = current.onerror = current.onend = null;
      current.abort();
    }
  }, []);
  return {
    listening, error, supported: Boolean(RecognitionEngine),
    toggle() {
      if (instance.current) { instance.current.stop(); return; }
      if (!RecognitionEngine) return;
      setError('');
      window.speechSynthesis?.cancel();
      const session = new RecognitionEngine();
      instance.current = session;
      session.lang = 'de-DE';
      session.interimResults = true;
      session.continuous = true;
      session.onresult = ({ results }) => {
        if (instance.current === session) setText(Array.from(results, result => result[0].transcript.trim()).join(' '));
      };
      session.onerror = ({ error: reason }) => {
        if (instance.current === session && reason !== 'aborted') {
          setError(recognitionErrors[reason] ?? 'Не вдалося розпізнати мовлення. Спробуй ще раз.');
        }
      };
      session.onend = () => {
        if (instance.current === session) {
          instance.current = null;
          setListening(false);
        }
      };
      try {
        session.start();
        setListening(true);
      } catch {
        instance.current = null;
        setError('Не вдалося запустити мікрофон. Перевір дозволи браузера.');
      }
    },
  };
}

export function useSynthesis() {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => () => {
    if (utteranceRef.current) {
      const utterance = utteranceRef.current;
      utteranceRef.current = null;
      utterance.onend = utterance.onerror = null;
      window.speechSynthesis?.cancel();
    }
  }, []);
  return {
    playing, error,
    play(text: string) {
      setError('');
      setPlaying(false);
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
        setError('Озвучування недоступне в цьому браузері.');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;
      utterance.lang = 'de-DE';
      utterance.rate = 0.88;
      const voices = window.speechSynthesis.getVoices();
      const german = voices.find(voice => voice.lang === 'de-DE') ?? voices.find(voice => voice.lang.startsWith('de'));
      if (german) utterance.voice = german;
      utterance.onend = () => {
        if (utteranceRef.current !== utterance) return;
        utteranceRef.current = null;
        setPlaying(false);
      };
      utterance.onerror = ({ error: reason }) => {
        if (utteranceRef.current !== utterance) return;
        utteranceRef.current = null;
        setPlaying(false);
        if (!['canceled', 'interrupted'].includes(reason)) setError('Не вдалося відтворити звук. Перевір доступність німецького голосу в браузері.');
      };
      try {
        window.speechSynthesis.speak(utterance);
        setPlaying(true);
      } catch {
        utteranceRef.current = null;
        setError('Не вдалося запустити озвучування.');
      }
    },
    stop() {
      utteranceRef.current = null;
      window.speechSynthesis?.cancel();
      setPlaying(false);
    },
  };
}
