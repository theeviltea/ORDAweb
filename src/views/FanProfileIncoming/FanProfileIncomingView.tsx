'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { Star } from '@/components/Star';
import { useDC } from '@/lib/dc';
import { vals, tick } from './FanProfileIncoming.vals';
import './FanProfileIncoming.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function FanProfileIncomingView(props: {}) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '1600px',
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
            padding: '44px 0 48px',
            background: 'linear-gradient(160deg, #172A51 0%, #0B3A6B 70%, #0B7DB0 140%)',
          }}
        >
          <Star w={320} h={320} fill="rgba(18, 158, 217, 0.16)" style={{ position: 'absolute', right: '-90px', top: '-80px' }} keepRatio />
          <div
            style={{
              position: 'absolute',
              left: '20px',
              bottom: '-30px',
              fontFamily: "'SO Sporty', 'Oswald', sans-serif",
              fontSize: '200px',
              fontWeight: '700',
              lineHeight: '0.86',
              color: 'rgba(255, 255, 255, 0.04)',
            }}
            aria-hidden="true"
          >
            ORDA FAN
          </div>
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
              gap: '26px',
              color: '#FFFFFF',
            }}
          >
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
              <Link style={{ color: '#7FA3C9', textDecoration: 'none' }} href="/fans">
                Фан-зона
              </Link>
              <Icon name="arrow-right-01" size={14} weight={2} color="#7FA3C9" />
              <Link style={{ color: '#7FA3C9', textDecoration: 'none' }} href="/fans/friends">
                Друзья
              </Link>
              <Icon name="arrow-right-01" size={14} weight={2} color="#7FA3C9" />
              <span style={{ color: '#CFE3F2' }}>Аружан Сейткали</span>
            </nav>
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 560px', display: 'flex', gap: '26px', alignItems: 'center', minWidth: '0' }} className="sc-wrap">
                <span
                  style={{
                    position: 'relative',
                    flexShrink: '0',
                    width: '136px',
                    height: '136px',
                    borderRadius: '50%',
                    padding: '4px',
                    boxSizing: 'border-box',
                    background: '#FFFFFF',
                    display: 'flex',
                  }}
                >
                  <span
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      background: '#FDE6E7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                      fontSize: '64px',
                      fontWeight: '600',
                      color: '#B0263A',
                    }}
                  >
                    А
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      right: '8px',
                      bottom: '10px',
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      background: '#1DB45A',
                      border: '4px solid #FFFFFF',
                      boxSizing: 'border-box',
                    }}
                  />
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                  <h1
                    style={{
                      margin: '0',
                      fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                      fontSize: '56px',
                      fontWeight: '600',
                      lineHeight: '0.95',
                      textTransform: 'uppercase',
                    }}
                    className="sc-hero-h1"
                  >
                    Аружан Сейткали
                  </h1>
                  <span style={{ fontSize: '16px', color: '#CFE3F2' }}>ORDA ID 018 552 · болеет с 2021 · в сети</span>
                  <span style={{ display: 'flex', gap: '8px' }}>
                    <span
                      style={{
                        height: '30px',
                        padding: '0 12px',
                        borderRadius: '15px',
                        background: 'rgba(255, 255, 255, 0.14)',
                        border: '1px solid rgba(255, 255, 255, 0.24)',
                        fontSize: '14px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Icon name="location-01" size={16} weight={2} color="#FFFFFF" />
                      Фан-сектор «Юг»
                    </span>
                    <span
                      style={{
                        height: '30px',
                        padding: '0 12px',
                        borderRadius: '15px',
                        background: 'rgba(255, 255, 255, 0.14)',
                        border: '1px solid rgba(255, 255, 255, 0.24)',
                        fontSize: '14px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Icon name="users" size={16} weight={2} color="#FFFFFF" />3 общих друга
                    </span>
                  </span>
                  <div
                    style={{
                      padding: '16px 18px',
                      borderRadius: '20px',
                      background: '#FFFFFF',
                      color: '#172A51',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '17px', fontWeight: '700' }}>
                      <Icon name="user-round-plus" size={22} weight={1.8} color="#129ED9" />
                      Аружан хочет добавить вас в друзья
                    </span>
                    <span style={{ display: 'flex', gap: '8px' }}>
                      <button
                        style={{
                          height: '48px',
                          padding: '0 16px',
                          borderRadius: '14px',
                          border: 'none',
                          boxSizing: 'border-box',
                          background: '#0B7DB0',
                          color: '#FFFFFF',
                          fontFamily: 'inherit',
                          fontSize: '16px',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '7px',
                          textDecoration: 'none',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                        type="button"
                      >
                        <Icon name="user-round-check" size={20} weight={1.9} color="#FFFFFF" />
                        Принять
                      </button>
                      <button
                        style={{
                          height: '48px',
                          padding: '0 16px',
                          borderRadius: '14px',
                          border: '1.5px solid #DCE3EE',
                          boxSizing: 'border-box',
                          background: '#FFFFFF',
                          color: '#172A51',
                          fontFamily: 'inherit',
                          fontSize: '16px',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '7px',
                          textDecoration: 'none',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                        type="button"
                      >
                        Отклонить
                      </button>
                    </span>
                  </div>
                </span>
              </div>
              <div style={{ flex: '1 1 420px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <div
                  style={{
                    flex: '1',
                    minWidth: '140px',
                    padding: '18px',
                    borderRadius: '22px',
                    background: 'rgba(255, 255, 255, 0.14)',
                    border: '1px solid rgba(255, 255, 255, 0.24)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <img style={{ width: '32px', height: '32px' }} src={asset('/img/coin.webp')} alt="" />
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '40px', fontWeight: '600', lineHeight: '1' }}>1 940</span>
                  <span style={{ fontSize: '14px', color: '#CFE3F2' }}>баллов</span>
                </div>
                <div
                  style={{
                    flex: '1',
                    minWidth: '140px',
                    padding: '18px',
                    borderRadius: '22px',
                    background: 'rgba(255, 255, 255, 0.14)',
                    border: '1px solid rgba(255, 255, 255, 0.24)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <Icon name="star-award-01" size={28} weight={1.8} color="#7CC6E9" />
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '40px', fontWeight: '600', lineHeight: '1' }}>18</span>
                  <span style={{ fontSize: '14px', color: '#CFE3F2' }}>уровень</span>
                </div>
                <div
                  style={{
                    flex: '1',
                    minWidth: '140px',
                    padding: '18px',
                    borderRadius: '22px',
                    background: 'rgba(255, 255, 255, 0.14)',
                    border: '1px solid rgba(255, 255, 255, 0.24)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <Icon name="ticket-01" size={28} weight={1.8} color="#7CC6E9" />
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '40px', fontWeight: '600', lineHeight: '1' }}>34</span>
                  <span style={{ fontSize: '14px', color: '#CFE3F2' }}>матчей на стадионе</span>
                </div>
              </div>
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
          aria-label="Профиль болельщика"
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
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div style={{ flex: '2 1 640px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px' }}>
                  <h2
                    style={{
                      margin: '0',
                      fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                      fontSize: '40px',
                      fontWeight: '600',
                      lineHeight: '1',
                      textTransform: 'uppercase',
                    }}
                    className="sc-h2"
                  >
                    Достижения
                  </h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '12px' }} className="sc-grid4">
                  <div
                    style={{
                      padding: '20px 12px',
                      borderRadius: '22px',
                      background: '#F2F6FA',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: '#FFF1D6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="champion" size={30} weight={1.8} color="#9A6200" />
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>Чемпион 2026</span>
                  </div>
                  <div
                    style={{
                      padding: '20px 12px',
                      borderRadius: '22px',
                      background: '#F2F6FA',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: '#FDE6E7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="fire" size={30} weight={1.8} color="#C8040F" />
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>Фан-сектор 30+</span>
                  </div>
                  <div
                    style={{
                      padding: '20px 12px',
                      borderRadius: '22px',
                      background: '#F2F6FA',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: '#E7F5FB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="football" size={30} weight={1.8} color="#0B7DB0" />
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>Прогнозист</span>
                  </div>
                  <div
                    style={{
                      padding: '20px 12px',
                      borderRadius: '22px',
                      background: '#F2F6FA',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: '#E3F6EC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="star-award-01" size={30} weight={1.8} color="#14804A" />
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>Знаток клуба</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px' }}>
                  <h2
                    style={{
                      margin: '0',
                      fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                      fontSize: '40px',
                      fontWeight: '600',
                      lineHeight: '1',
                      textTransform: 'uppercase',
                    }}
                    className="sc-h2"
                  >
                    На форуме
                  </h2>
                  <Link
                    style={{ fontSize: '16px', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                    href="/fans/forum"
                  >
                    Все темы
                    <Icon name="arrow-right-01" size={18} weight={2} color="#0B7DB0" />
                  </Link>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }} className="sc-grid2">
                  <Link
                    style={{
                      padding: '18px 20px',
                      borderRadius: '22px',
                      background: '#F2F6FA',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      color: '#172A51',
                      textDecoration: 'none',
                    }}
                    href="/fans/forum/thread"
                  >
                    <span style={{ alignSelf: 'flex-start' }}>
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
                    </span>
                    <span style={{ fontSize: '18px', fontWeight: '700', lineHeight: '1.3' }}>Кто был лучшим на поле против «Кайрата»?</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#5B6B8C' }}>
                      <Icon name="bubble-chat" size={16} weight={1.8} color="#5B6B8C" />
                      48 ответов · 2 дня назад
                    </span>
                  </Link>
                  <Link
                    style={{
                      padding: '18px 20px',
                      borderRadius: '22px',
                      background: '#F2F6FA',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      color: '#172A51',
                      textDecoration: 'none',
                    }}
                    href="/fans/forum/thread"
                  >
                    <span style={{ alignSelf: 'flex-start' }}>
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
                    <span style={{ fontSize: '18px', fontWeight: '700', lineHeight: '1.3' }}>Собираем баннер на чемпионский парад — нужны руки</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#5B6B8C' }}>
                      <Icon name="bubble-chat" size={16} weight={1.8} color="#5B6B8C" />
                      17 ответов · неделю назад
                    </span>
                  </Link>
                </div>
              </div>
              <aside style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '22px', borderRadius: '24px', background: '#F2F6FA', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '26px', fontWeight: '600', textTransform: 'uppercase' }}>
                    Общие друзья · 3
                  </span>
                  <Link
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 0',
                      borderBottom: '1px solid #EEF3F8',
                      color: '#172A51',
                      textDecoration: 'none',
                    }}
                    href="/fans/fan"
                  >
                    <span style={{ position: 'relative', flexShrink: '0', width: '44px', height: '44px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#E3F6EC',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '18px', fontWeight: '600', lineHeight: '1', color: '#14804A' }}
                        >
                          Т
                        </span>
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          right: '0',
                          bottom: '0',
                          width: '11px',
                          height: '11px',
                          borderRadius: '50%',
                          background: '#1DB45A',
                          border: '2px solid #FFFFFF',
                          boxSizing: 'border-box',
                        }}
                        aria-label="в сети"
                      />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column' }}>
                      <b style={{ fontSize: '16px' }}>Тимур Абдрахманов</b>
                      <span style={{ fontSize: '13px', color: '#5B6B8C' }}>Ур. 31 · Фан-сектор «Юг»</span>
                    </span>
                  </Link>
                  <Link
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 0',
                      borderBottom: '1px solid #EEF3F8',
                      color: '#172A51',
                      textDecoration: 'none',
                    }}
                    href="/fans/fan"
                  >
                    <span style={{ position: 'relative', flexShrink: '0', width: '44px', height: '44px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#E7F5FB',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '18px', fontWeight: '600', lineHeight: '1', color: '#0B7DB0' }}
                        >
                          Е
                        </span>
                      </span>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column' }}>
                      <b style={{ fontSize: '16px' }}>Ерлан Тулегенов</b>
                      <span style={{ fontSize: '13px', color: '#5B6B8C' }}>Ур. 24 · Сектор B</span>
                    </span>
                  </Link>
                  <Link
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', color: '#172A51', textDecoration: 'none' }}
                    href="/fans/fan"
                  >
                    <span style={{ position: 'relative', flexShrink: '0', width: '44px', height: '44px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#EEF3F8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '18px', fontWeight: '600', lineHeight: '1', color: '#5B6B8C' }}
                        >
                          С
                        </span>
                      </span>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column' }}>
                      <b style={{ fontSize: '16px' }}>Сабина Ергали</b>
                      <span style={{ fontSize: '13px', color: '#5B6B8C' }}>Ур. 21 · Фан-сектор «Юг»</span>
                    </span>
                  </Link>
                </div>
                <div style={{ padding: '22px', borderRadius: '24px', background: '#E7F5FB', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em', color: '#0B7DB0' }}>БЛИЖАЙШИЙ МАТЧ</span>
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '26px', fontWeight: '600', textTransform: 'uppercase' }}>
                    Аружан идёт на ORDA — Кайрат
                  </span>
                  <span style={{ fontSize: '15px', color: '#5B6B8C' }}>25 октября, 19:00 · Фан-сектор «Юг», ряд 4</span>
                  <Link
                    style={{
                      height: '48px',
                      padding: '0 16px',
                      borderRadius: '14px',
                      border: 'none',
                      boxSizing: 'border-box',
                      background: '#0B7DB0',
                      color: '#FFFFFF',
                      fontFamily: 'inherit',
                      fontSize: '16px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '7px',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      alignSelf: 'flex-start',
                      marginTop: '4px',
                    }}
                    href="/tickets"
                  >
                    <Icon name="ticket-01" size={20} weight={1.9} color="#FFFFFF" />
                    Купить билет рядом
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
