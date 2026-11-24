'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { Star } from '@/components/Star';
import { useDC } from '@/lib/dc';
import { vals, tick } from './Forum.vals';
import './Forum.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ForumView(props: {}) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '2000px',
          background: '#172A51',
          paddingBottom: '1px',
          fontFamily: "'Roboto Condensed', sans-serif",
          color: '#172A51',
        }}
      >
        <section
          style={{
            position: 'relative',
            overflow: 'hidden',
            padding: '44px 0 40px',
            background: 'linear-gradient(160deg, #172A51 0%, #0B3A6B 70%, #0B7DB0 140%)',
          }}
        >
          <Star w={300} h={300} fill="rgba(18, 158, 217, 0.16)" style={{ position: 'absolute', right: '-90px', top: '-70px' }} keepRatio />
          <Star w={26} h={26} fill="#FFFFFF" style={{ position: 'absolute', right: '24%', top: '60px' }} keepRatio />
          <Star w={12} h={12} fill="#7CC6E9" style={{ position: 'absolute', right: '18%', top: '150px' }} keepRatio />
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '0 40px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '32px',
              flexWrap: 'wrap',
              color: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0' }}>
              <nav
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '14px',
                  fontWeight: '700',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#7FA3C9',
                }}
                aria-label="Навигация"
              >
                <Link style={{ color: '#7FA3C9', textDecoration: 'none' }} href="/">
                  Главная
                </Link>
                <Icon name="arrow-right-01" size={14} weight={2} color="#7FA3C9" />
                <Link style={{ color: '#7FA3C9', textDecoration: 'none' }} href="/fans">
                  Фан-зона
                </Link>
                <Icon name="arrow-right-01" size={14} weight={2} color="#7FA3C9" />
                <span style={{ color: '#CFE3F2' }}>Форум</span>
              </nav>
              <h1
                style={{
                  margin: '0',
                  fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                  fontSize: '64px',
                  fontWeight: '600',
                  lineHeight: '0.92',
                  textTransform: 'uppercase',
                }}
                className="sc-hero-h1"
              >
                Трибуна онлайн
              </h1>
              <span style={{ fontSize: '18px', color: '#CFE3F2', maxWidth: '560px', lineHeight: '1.4' }}>
                Форум болельщиков ORDA: матчи, трансферы, выезды и всё, чем живёт фан-сектор
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-end' }}>
              <label
                style={{
                  width: '420px',
                  maxWidth: '100%',
                  height: '56px',
                  padding: '0 18px',
                  borderRadius: '18px',
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <Icon name="search-01" size={22} weight={1.8} color="#CFE3F2" />
                <span style={{ fontSize: '17px', color: '#CFE3F2' }}>Поиск по форуму</span>
              </label>
              <span style={{ fontSize: '15px', color: '#CFE3F2' }}>
                <b style={{ color: '#FFFFFF' }}>3 420</b> болельщиков · <b style={{ color: '#3BE07F' }}>128</b> онлайн
              </span>
            </div>
          </div>
        </section>
        <section
          style={{
            position: 'relative',
            margin: '0 max(24px, calc((100% - 1280px) / 2)) 40px',
            borderRadius: '32px',
            overflow: 'hidden',
            background: '#FFFFFF',
            padding: '48px 0',
          }}
          aria-label="Форум"
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '0 40px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }} className="sc-cols">
              <aside style={{ flex: '0 0 260px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <Link
                  style={{
                    height: '48px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    background: '#172A51',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '700',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum"
                >
                  <Icon name="fire" size={20} weight={1.8} color="#FFFFFF" />
                  Все темы<span style={{ marginLeft: 'auto', fontSize: '13px', color: '#A9C6E3' }}>208</span>
                </Link>
                <Link
                  style={{
                    height: '48px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    color: '#172A51',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum"
                >
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: '#E7F5FB',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="football" size={18} weight={1.8} color="#0B7DB0" />
                  </span>
                  Матчи<span style={{ marginLeft: 'auto', fontSize: '13px', color: '#8E9BB5' }}>46</span>
                </Link>
                <Link
                  style={{
                    height: '48px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    color: '#172A51',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum"
                >
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: '#FFF1D6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="arrow-data-transfer-horizontal" size={18} weight={1.8} color="#9A6200" />
                  </span>
                  Трансферы и состав<span style={{ marginLeft: 'auto', fontSize: '13px', color: '#8E9BB5' }}>31</span>
                </Link>
                <Link
                  style={{
                    height: '48px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    color: '#172A51',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum"
                >
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: '#E3F6EC',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="location-01" size={18} weight={1.8} color="#14804A" />
                  </span>
                  Стадион и выезды<span style={{ marginLeft: 'auto', fontSize: '13px', color: '#8E9BB5' }}>22</span>
                </Link>
                <Link
                  style={{
                    height: '48px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    color: '#172A51',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum"
                >
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: '#FDE6E7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="fire" size={18} weight={1.8} color="#C8040F" />
                  </span>
                  Фан-культура<span style={{ marginLeft: 'auto', fontSize: '13px', color: '#8E9BB5' }}>38</span>
                </Link>
                <Link
                  style={{
                    height: '48px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    color: '#172A51',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum"
                >
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: '#E3EAF3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="t-shirt" size={18} weight={1.8} color="#172A51" />
                  </span>
                  Форма и мерч<span style={{ marginLeft: 'auto', fontSize: '13px', color: '#8E9BB5' }}>17</span>
                </Link>
                <Link
                  style={{
                    height: '48px',
                    padding: '0 14px',
                    borderRadius: '14px',
                    color: '#172A51',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum"
                >
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '10px',
                      background: '#EEF3F8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="bubble-chat" size={18} weight={1.8} color="#5B6B8C" />
                  </span>
                  Оффтоп<span style={{ marginLeft: 'auto', fontSize: '13px', color: '#8E9BB5' }}>54</span>
                </Link>
                <Link
                  style={{
                    marginTop: '12px',
                    height: '52px',
                    borderRadius: '16px',
                    background: '#0B7DB0',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '16px',
                    fontWeight: '700',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum/new"
                >
                  <Icon name="edit-02" size={20} weight={2} color="#FFFFFF" />
                  Новая тема
                </Link>
              </aside>
              <div style={{ flex: '1 1 auto', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <Link
                  style={{
                    position: 'relative',
                    margin: '0',
                    padding: '14px 16px',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    background: 'linear-gradient(120deg, #172A51 0%, #0B3A6B 100%)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum/thread"
                >
                  <Star w={90} h={90} fill="rgba(18, 158, 217, 0.25)" style={{ position: 'absolute', right: '-30px', top: '-26px' }} keepRatio />
                  <span
                    style={{
                      position: 'relative',
                      flexShrink: '0',
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: 'rgba(255, 255, 255, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="live-streaming-01" size={24} weight={1.8} color="#FFFFFF" />
                  </span>
                  <span style={{ position: 'relative', flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span
                        style={{
                          height: '20px',
                          padding: '0 7px',
                          borderRadius: '6px',
                          background: '#E30512',
                          fontSize: '11px',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#FFFFFF' }} />
                        LIVE 67′
                      </span>
                      <span style={{ fontSize: '12px', color: '#A9C6E3' }}>Матч-центр</span>
                    </span>
                    <span style={{ fontSize: '17px', fontWeight: '700' }}>ORDA 1 : 0 Кайрат — обсуждаем</span>
                    <span style={{ fontSize: '13px', color: '#CFE3F2' }}>236 сообщений · 128 онлайн</span>
                  </span>
                  <Icon name="arrow-right-01" size={22} weight={1.8} color="#FFFFFF" />
                </Link>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    style={{
                      flexShrink: '0',
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '20px',
                      border: '0',
                      background: '#172A51',
                      color: '#FFFFFF',
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                    type="button"
                    aria-pressed="true"
                  >
                    Горячее
                  </button>
                  <button
                    style={{
                      flexShrink: '0',
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '20px',
                      border: '0',
                      background: '#E3EAF3',
                      color: '#172A51',
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                    type="button"
                    aria-pressed="false"
                  >
                    Новые
                  </button>
                  <button
                    style={{
                      flexShrink: '0',
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '20px',
                      border: '0',
                      background: '#E3EAF3',
                      color: '#172A51',
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                    type="button"
                    aria-pressed="false"
                  >
                    Без ответа
                  </button>
                  <button
                    style={{
                      flexShrink: '0',
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '20px',
                      border: '0',
                      background: '#E3EAF3',
                      color: '#172A51',
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                    type="button"
                    aria-pressed="false"
                  >
                    Мои темы
                  </button>
                </div>
                <Link
                  style={{
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                    border: '1.5px solid #B8E2F4',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    color: '#172A51',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum/thread"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        height: '24px',
                        padding: '0 8px',
                        borderRadius: '7px',
                        background: '#172A51',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Icon name="champion" size={13} weight={2} color="#FFFFFF" />
                      Клуб
                    </span>
                    <span
                      style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: '700', color: '#5B6B8C' }}
                    >
                      <Icon name="pin" size={14} weight={1.8} color="#5B6B8C" />
                      Закреплено
                    </span>
                  </span>
                  <span style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.28' }}>Правила форума и как получить значок «Знаток»</span>
                      <span
                        style={{
                          fontSize: '14px',
                          lineHeight: '1.38',
                          color: '#5B6B8C',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: '2',
                          overflow: 'hidden',
                        }}
                      >
                        Коротко: уважаем друг друга, без ставок и спама. За полезные ответы — баллы и значок в профиле.
                      </span>
                    </span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <img style={{ width: '18px', height: '22px', objectFit: 'contain' }} src={asset('/img/crest.png')} alt="" />
                    <span style={{ fontSize: '13px', color: '#5B6B8C' }}>ФК «Ордабасы» · 1 ноября</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingTop: '10px', borderTop: '1px solid #EEF3F8' }}>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      👏 41
                    </span>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      🔥 12
                    </span>
                    <span
                      style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', fontWeight: '700', color: '#5B6B8C' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />
                        310
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="bubble-chat" size={16} weight={1.8} color="#5B6B8C" />
                        64
                      </span>
                    </span>
                  </span>
                </Link>
                <Link
                  style={{
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    color: '#172A51',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum/thread"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        height: '24px',
                        padding: '0 8px',
                        borderRadius: '7px',
                        background: '#E7F5FB',
                        color: '#0B7DB0',
                        fontSize: '12px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Icon name="football" size={13} weight={2} color="#0B7DB0" />
                      Матчи
                    </span>
                    <span
                      style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', fontWeight: '700', color: '#C8040F' }}
                    >
                      <Icon name="fire" size={14} weight={2} color="#C8040F" />
                      Горячее
                    </span>
                  </span>
                  <span style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.28' }}>Кто был лучшим на поле против «Кайрата»?</span>
                      <span
                        style={{
                          fontSize: '14px',
                          lineHeight: '1.38',
                          color: '#5B6B8C',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: '2',
                          overflow: 'hidden',
                        }}
                      >
                        Как по мне, Эвертон сделал игру: гол, ассист и ещё отрабатывал в обороне. Но вратарь тоже вытащил два мёртвых…
                      </span>
                    </span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ position: 'relative', flexShrink: '0', width: '22px', height: '22px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#E3F6EC',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '9px', fontWeight: '600', lineHeight: '1', color: '#14804A' }}
                        >
                          Т
                        </span>
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          right: '0',
                          bottom: '0',
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: '#1DB45A',
                          border: '2px solid #FFFFFF',
                          boxSizing: 'border-box',
                        }}
                        aria-label="в сети"
                      />
                    </span>
                    <span style={{ fontSize: '13px', color: '#5B6B8C' }}>Тимур А. · 2 ч назад</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingTop: '10px', borderTop: '1px solid #EEF3F8' }}>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#E7F5FB',
                        border: '1.5px solid #7CC6E9',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#0B7DB0',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      ⚽ 24
                    </span>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      🔥 18
                    </span>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      👏 9
                    </span>
                    <span
                      style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', fontWeight: '700', color: '#5B6B8C' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />
                        112
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="bubble-chat" size={16} weight={1.8} color="#5B6B8C" />
                        48
                      </span>
                    </span>
                  </span>
                </Link>
                <Link
                  style={{
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    color: '#172A51',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum/thread"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        height: '24px',
                        padding: '0 8px',
                        borderRadius: '7px',
                        background: '#FDE6E7',
                        color: '#C8040F',
                        fontSize: '12px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Icon name="fire" size={13} weight={2} color="#C8040F" />
                      Фан-культура
                    </span>
                  </span>
                  <span style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.28' }}>Собираем баннер на чемпионский парад — нужны руки</span>
                      <span
                        style={{
                          fontSize: '14px',
                          lineHeight: '1.38',
                          color: '#5B6B8C',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: '2',
                          overflow: 'hidden',
                        }}
                      >
                        Ткань и краска есть, нужны 10 человек в субботу с 12:00 у входа «Юг». Пишите в ответах!
                      </span>
                    </span>
                    <img
                      style={{ flexShrink: '0', width: '72px', height: '72px', borderRadius: '14px', objectFit: 'cover' }}
                      src={asset('/img/news-huddle.webp')}
                      alt=""
                    />
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ position: 'relative', flexShrink: '0', width: '22px', height: '22px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#EEF3F8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '9px', fontWeight: '600', lineHeight: '1', color: '#5B6B8C' }}
                        >
                          С
                        </span>
                      </span>
                    </span>
                    <span style={{ fontSize: '13px', color: '#5B6B8C' }}>Сабина Е. · 5 ч назад</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingTop: '10px', borderTop: '1px solid #EEF3F8' }}>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      ❤️ 21
                    </span>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      🙌 8
                    </span>
                    <span
                      style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', fontWeight: '700', color: '#5B6B8C' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />
                        54
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="bubble-chat" size={16} weight={1.8} color="#5B6B8C" />
                        17
                      </span>
                    </span>
                  </span>
                </Link>
                <Link
                  style={{
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    color: '#172A51',
                    textDecoration: 'none',
                  }}
                  href="/fans/forum/thread"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        height: '24px',
                        padding: '0 8px',
                        borderRadius: '7px',
                        background: '#FFF1D6',
                        color: '#9A6200',
                        fontSize: '12px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Icon name="arrow-data-transfer-horizontal" size={13} weight={2} color="#9A6200" />
                      Трансферы и состав
                    </span>
                  </span>
                  <span style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.28' }}>Слухи: кого усилим зимой?</span>
                      <span
                        style={{
                          fontSize: '14px',
                          lineHeight: '1.38',
                          color: '#5B6B8C',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: '2',
                          overflow: 'hidden',
                        }}
                      >
                        Собираю всё, что пишут: нападающий из Сербии, левый защитник из «Астаны»… Ваши ставки?
                      </span>
                    </span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ position: 'relative', flexShrink: '0', width: '22px', height: '22px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#E7F5FB',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '9px', fontWeight: '600', lineHeight: '1', color: '#0B7DB0' }}
                        >
                          Е
                        </span>
                      </span>
                    </span>
                    <span style={{ fontSize: '13px', color: '#5B6B8C' }}>Ерлан Т. · вчера</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingTop: '10px', borderTop: '1px solid #EEF3F8' }}>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      🤔 15
                    </span>
                    <span
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '14px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      ⚽ 11
                    </span>
                    <span
                      style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', fontWeight: '700', color: '#5B6B8C' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />
                        87
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Icon name="bubble-chat" size={16} weight={1.8} color="#5B6B8C" />
                        63
                      </span>
                    </span>
                  </span>
                </Link>
              </div>
              <aside style={{ flex: '0 0 300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '20px', borderRadius: '24px', background: '#F2F6FA', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span
                    style={{
                      fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                      fontSize: '24px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                    }}
                  >
                    Знатоки недели
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #DCE3EE' }}>
                    <span style={{ width: '24px', fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '22px', fontWeight: '600', color: '#0B7DB0' }}>
                      1
                    </span>
                    <span style={{ position: 'relative', flexShrink: '0', width: '40px', height: '40px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#E3F6EC',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '17px', fontWeight: '600', lineHeight: '1', color: '#14804A' }}
                        >
                          Т
                        </span>
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          right: '0',
                          bottom: '0',
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: '#1DB45A',
                          border: '2px solid #FFFFFF',
                          boxSizing: 'border-box',
                        }}
                        aria-label="в сети"
                      />
                    </span>
                    <span style={{ flexGrow: '1', display: 'flex', flexDirection: 'column' }}>
                      <b style={{ fontSize: '15px' }}>Тимур А.</b>
                      <span style={{ fontSize: '13px', color: '#5B6B8C' }}>86 полезных ответов</span>
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #DCE3EE' }}>
                    <span style={{ width: '24px', fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '22px', fontWeight: '600', color: '#0B7DB0' }}>
                      2
                    </span>
                    <span style={{ position: 'relative', flexShrink: '0', width: '40px', height: '40px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#E7F5FB',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '17px', fontWeight: '600', lineHeight: '1', color: '#0B7DB0' }}
                        >
                          Е
                        </span>
                      </span>
                    </span>
                    <span style={{ flexGrow: '1', display: 'flex', flexDirection: 'column' }}>
                      <b style={{ fontSize: '15px' }}>Ерлан Т.</b>
                      <span style={{ fontSize: '13px', color: '#5B6B8C' }}>64 полезных ответов</span>
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0' }}>
                    <span style={{ width: '24px', fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '22px', fontWeight: '600', color: '#0B7DB0' }}>
                      3
                    </span>
                    <span style={{ position: 'relative', flexShrink: '0', width: '40px', height: '40px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#EEF3F8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '17px', fontWeight: '600', lineHeight: '1', color: '#5B6B8C' }}
                        >
                          С
                        </span>
                      </span>
                    </span>
                    <span style={{ flexGrow: '1', display: 'flex', flexDirection: 'column' }}>
                      <b style={{ fontSize: '15px' }}>Сабина Е.</b>
                      <span style={{ fontSize: '13px', color: '#5B6B8C' }}>41 полезных ответов</span>
                    </span>
                  </div>
                </div>
                <div style={{ padding: '20px', borderRadius: '24px', background: '#E7F5FB', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '24px', fontWeight: '600', textTransform: 'uppercase' }}>
                    Правила форума
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: '1.5', color: '#33415F' }}>
                    Уважаем друг друга и соперников. Без ставок, рекламы и спама. За полезные ответы — баллы и значок «Знаток».
                  </span>
                  <Link
                    style={{ fontSize: '15px', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                    href="/fans/forum/thread"
                  >
                    Читать полностью
                    <Icon name="arrow-right-01" size={16} weight={2} color="#0B7DB0" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <div style={{ position: 'absolute', right: '32px', top: '790px', zIndex: '30' }} />
      </div>
    </>
  );
}
