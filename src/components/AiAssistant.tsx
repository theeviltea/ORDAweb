'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { asset } from '@/lib/asset';

/**
 * ИИ-помощник ORDA: мяч в правом нижнем углу на всех страницах и панель чата.
 * Прототип: ответы заготовлены, ChatGPT подключим через бэкенд. Открыть можно и ссылкой #ai.
 */
type Msg = { from: 'me' | 'ai'; text: string; match?: boolean };

const NAVY = '#172A51';
const SUGGEST: [string, string][] = [
  ['calendar-03', 'Когда следующий матч?'],
  ['ticket-01', 'Как купить билет в фан-сектор?'],
  ['football', 'Кто лучший бомбардир сезона?'],
  ['star-award-01', 'Как заработать больше баллов?'],
];

function answer(q: string): Msg {
  const t = q.toLowerCase();
  if (t.includes('матч') || t.includes('билет'))
    return { from: 'ai', text: 'Следующий домашний матч — ORDA — Кайрат, 25 октября в 19:00. В фан-секторе «Юг» осталось 46 мест 🔥', match: true };
  if (t.includes('балл'))
    return { from: 'ai', text: 'Баллы дают за викторины, прогнозы, задания и отметку на стадионе. Больше всего — за игры в матч-день: до +150 за один матч.' };
  if (t.includes('бомбардир')) return { from: 'ai', text: 'Лучший бомбардир сезона — Эвертон Мораес: 14 голов и 6 передач в чемпионате.' };
  return {
    from: 'ai',
    text: 'Пока я отвечаю на вопросы о матчах, билетах, игроках и баллах. Попробуйте спросить по-другому — или загляните в нужный раздел сайта.',
  };
}

function Ball({ size }: { size: number }) {
  return <img src={asset('/img/ai-ball.svg')} alt="" width={size} height={size} style={{ display: 'block', width: size, height: size }} />;
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState('');
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => {
      if (location.hash === '#ai') setOpen(true);
    };
    on();
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, busy]);

  const ask = (q: string) => {
    if (!q.trim() || busy) return;
    setMsgs((m) => [...m, { from: 'me', text: q.trim() }]);
    setText('');
    setBusy(true);
    setTimeout(() => {
      setMsgs((m) => [...m, answer(q)]);
      setBusy(false);
    }, 1200);
  };

  return (
    <>
      {open && (
        <div role="dialog" aria-label="ИИ-помощник ORDA" className="orda-ai-panel">
          <div className="orda-ai-head">
            <Ball size={40} />
            <span style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: 20, fontWeight: 600, lineHeight: 1, textTransform: 'uppercase' }}>
                ORDA AI
              </span>
              <span style={{ fontSize: 12, color: busy ? '#0B7DB0' : '#1DB45A', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: busy ? '#0B7DB0' : '#1DB45A' }} />
                {busy ? 'Печатает…' : 'Онлайн · на базе ChatGPT'}
              </span>
            </span>
            <button type="button" aria-label="Новый чат" className="orda-ai-round" onClick={() => setMsgs([])}>
              <Icon name="message-add-01" size={20} color={NAVY} />
            </button>
            <button type="button" aria-label="Закрыть" className="orda-ai-round" onClick={() => setOpen(false)}>
              <Icon name="cancel-01" size={20} color={NAVY} />
            </button>
          </div>
          <div ref={list} className="orda-ai-list">
            {msgs.length === 0 && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center', padding: '6px 0 4px' }}>
                  <Ball size={72} />
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: 28, fontWeight: 600, lineHeight: 1, textTransform: 'uppercase' }}>
                    Салем!
                  </span>
                  <span style={{ fontSize: 15, lineHeight: 1.45, color: '#5B6B8C', maxWidth: 320 }}>
                    Я ИИ-помощник ORDA. Спросите про матчи, билеты, игроков или баллы.
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
                  {SUGGEST.map(([ic, q]) => (
                    <button key={q} type="button" className="orda-ai-sugg" onClick={() => ask(q)}>
                      <Icon name={ic} size={18} color="#129ED9" />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {msgs.map((m, i) =>
              m.from === 'me' ? (
                <div key={i} className="orda-ai-me">
                  {m.text}
                </div>
              ) : (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ flexShrink: 0, marginTop: 2 }}>
                    <Ball size={32} />
                  </span>
                  <div className="orda-ai-bot">
                    <span>{m.text}</span>
                    {m.match && (
                      <Link href="/tickets" className="orda-ai-match">
                        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: '#5B6B8C' }}>ПРЕМЬЕР-ЛИГА · 26 ТУР</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <img src={asset('/img/crest.png')} alt="" style={{ width: 26, height: 32, objectFit: 'contain' }} />
                          <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: 19, fontWeight: 600 }}>ORDA — КАЙРАТ</span>
                          <img src={asset('/img/club-kairat.webp')} alt="" style={{ width: 26, height: 32, objectFit: 'contain', marginLeft: 'auto' }} />
                        </span>
                        <span style={{ fontSize: 13, color: '#5B6B8C' }}>25 октября, 19:00 · Стадион им. Х. Мунайтпасова</span>
                        <span className="orda-ai-buy">
                          <Icon name="ticket-01" size={18} color="#FFFFFF" />
                          Купить билет · от 2 500 ₸
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              ),
            )}
            {busy && (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Ball size={32} />
                <span className="orda-ai-dots" aria-label="Помощник печатает">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            )}
          </div>
          <form
            className="orda-ai-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(text);
            }}
          >
            <div className="orda-ai-field">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Спросите что-нибудь…" aria-label="Вопрос помощнику" maxLength={500} />
              <button type="submit" aria-label="Отправить" disabled={!text.trim() || busy} style={{ background: text.trim() && !busy ? '#0B7DB0' : '#DCE3EE' }}>
                <Icon name="arrow-up-02" size={20} color={text.trim() && !busy ? '#FFFFFF' : '#8E9BB5'} weight={2} />
              </button>
            </div>
            <span style={{ textAlign: 'center', fontSize: 11, color: '#8E9BB5' }}>ИИ на базе ChatGPT может ошибаться. Важное проверяйте на сайте</span>
          </form>
        </div>
      )}
      <button
        type="button"
        className={open ? 'orda-ai-fab is-open' : 'orda-ai-fab'}
        aria-label={open ? 'Закрыть помощника' : 'ИИ-помощник ORDA'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <Icon name="cancel-01" size={28} color="#FFFFFF" weight={2} />
        ) : (
          <>
            <span className="orda-ai-pulse" aria-hidden="true" />
            <Ball size={64} />
            <span className="orda-ai-badge" aria-hidden="true">
              <Icon name="sparkles" size={16} color="#FFFFFF" weight={2} />
            </span>
          </>
        )}
      </button>
    </>
  );
}
