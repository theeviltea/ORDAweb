'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { Star } from '@/components/Star';
import { useDC } from '@/lib/dc';
import { vals, tick } from './Messages.vals';
import './Messages.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function MessagesView(props: {}) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '1400px',
          background: '#172A51',
          paddingBottom: '1px',
          fontFamily: "'Roboto Condensed', sans-serif",
          color: '#172A51',
        }}
      >
        <section
          style={{
            position: 'relative',
            margin: '32px max(24px, calc((100% - 1280px) / 2)) 40px',
            height: '760px',
            borderRadius: '32px',
            overflow: 'hidden',
            background: '#FFFFFF',
            display: 'flex',
          }}
          className="sc-msg"
          aria-label="Сообщения"
        >
          <aside
            style={{
              flex: '0 0 380px',
              minWidth: '0',
              padding: '20px 14px',
              background: '#F2F6FA',
              borderRight: '1px solid #EEF3F8',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px' }}>
              <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '30px', fontWeight: '600', textTransform: 'uppercase' }}>Чаты</span>
              <button
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  border: '0',
                  background: '#0B7DB0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                type="button"
                aria-label="Новое сообщение"
              >
                <Icon name="message-add-01" size={20} weight={1.8} color="#FFFFFF" />
              </button>
            </div>
            <label
              style={{
                height: '48px',
                padding: '0 14px',
                borderRadius: '14px',
                background: '#FFFFFF',
                border: '1px solid #DCE3EE',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <Icon name="search-01" size={20} weight={1.8} color="#5B6B8C" />
              <span style={{ fontSize: '15px', color: '#8E9BB5' }}>Поиск по сообщениям</span>
            </label>
            <Link
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #E7F5FB 100%)',
                border: '1px solid #CDE9F6',
                color: '#172A51',
                textDecoration: 'none',
              }}
              href="/#ai"
            >
              <span style={{ position: 'relative', display: 'inline-flex', width: '48px', height: '48px', flexShrink: '0' }}>
                <svg style={{ display: 'block' }} aria-hidden="true" width="48" height="48" viewBox="0 0 64 64">
                  <defs>
                    <radialGradient id="bl48" cx="38%" cy="30%" r="75%">
                      <stop offset="0" stopColor="#FFFFFF" />
                      <stop offset="0.65" stopColor="#F2F6FA" />
                      <stop offset="1" stopColor="#C9D8E8" />
                    </radialGradient>
                    <clipPath id="bc48">
                      <circle cx="32" cy="32" r="30" />
                    </clipPath>
                  </defs>
                  <circle cx="32" cy="32" r="30" fill="url(#bl48)" />
                  <g clip-path="url(#bc48)" fill="#172A51">
                    <polygon points="32.00,23.50 41.04,30.06 37.58,40.69 26.42,40.69 22.96,30.06" />
                    <polygon points="32.00,15.00 23.44,8.78 26.71,-1.28 37.29,-1.28 40.56,8.78" />
                    <polygon points="49.12,27.44 52.39,17.38 62.97,17.38 66.24,27.44 57.68,33.66" />
                    <polygon points="42.58,47.56 53.16,47.56 56.43,57.62 47.87,63.84 39.31,57.62" />
                    <polygon points="21.42,47.56 24.69,57.62 16.13,63.84 7.57,57.62 10.84,47.56" />
                    <polygon points="14.88,27.44 6.32,33.66 -2.24,27.44 1.03,17.38 11.61,17.38" />
                  </g>
                  <g clip-path="url(#bc48)" stroke="#172A51" strokeWidth="1.6" strokeLinecap="round">
                    <line x1="32.00" y1="23.50" x2="32.00" y2="14.50" />
                    <line x1="41.04" y1="30.06" x2="49.59" y2="27.28" />
                    <line x1="37.58" y1="40.69" x2="42.87" y2="47.97" />
                    <line x1="26.42" y1="40.69" x2="21.13" y2="47.97" />
                    <line x1="22.96" y1="30.06" x2="14.41" y2="27.28" />
                  </g>
                  <circle cx="32" cy="32" r="30" fill="none" stroke="rgba(23,42,81,0.18)" strokeWidth="1" />
                </svg>
                <span
                  style={{
                    position: 'absolute',
                    right: '-3px',
                    top: '-3px',
                    width: '21px',
                    height: '21px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #129ED9 0%, #0B7DB0 100%)',
                    border: '2px solid #FFFFFF',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 3px 8px rgba(11, 125, 176, 0.45)',
                  }}
                >
                  <Icon name="sparkles" size={12} weight={2} color="#FFFFFF" />
                </span>
              </span>
              <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <b style={{ fontSize: '16px' }}>ORDA AI</b>
                <span style={{ fontSize: '14px', color: '#5B6B8C' }}>Спросите про матч с «Кайратом» 👋</span>
              </span>
              <Icon name="pin" size={18} weight={1.8} color="#8E9BB5" />
            </Link>
            <span style={{ padding: '6px 6px 0', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', color: '#8E9BB5' }}>ДРУЗЬЯ</span>
            <Link
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '18px',
                background: '#FFFFFF',
                boxShadow: '0 2px 12px rgba(23, 42, 81, 0.08)',
                color: '#172A51',
                textDecoration: 'none',
              }}
              href="/messages"
            >
              <span style={{ position: 'relative', flexShrink: '0', width: '48px', height: '48px', display: 'inline-flex' }}>
                <span
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    background: '#FDE6E7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#B0263A' }}>
                    А
                  </span>
                </span>
                <span
                  style={{
                    position: 'absolute',
                    right: '0',
                    bottom: '0',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#1DB45A',
                    border: '2px solid #FFFFFF',
                    boxSizing: 'border-box',
                  }}
                  aria-label="в сети"
                />
              </span>
              <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <b style={{ fontSize: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Аружан Сейткали</b>
                <span style={{ fontSize: '14px', color: '#5B6B8C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  <b style={{ color: '#172A51', fontWeight: '600' }}>Вы:</b> Возьму рядом с тобой, какой ряд?
                </span>
              </span>
              <span style={{ flexShrink: '0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#8E9BB5' }}>
                  <Icon name="tick-double-02" size={16} weight={2} color="#129ED9" />
                  12:44
                </span>
              </span>
            </Link>
            <Link
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '18px',
                background: 'transparent',
                color: '#172A51',
                textDecoration: 'none',
              }}
              href="/messages"
            >
              <span style={{ position: 'relative', flexShrink: '0', width: '48px', height: '48px', display: 'inline-flex' }}>
                <span
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    background: '#E3F6EC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#14804A' }}>
                    Т
                  </span>
                </span>
                <span
                  style={{
                    position: 'absolute',
                    right: '0',
                    bottom: '0',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#1DB45A',
                    border: '2px solid #F2F6FA',
                    boxSizing: 'border-box',
                  }}
                  aria-label="в сети"
                />
              </span>
              <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <b style={{ fontSize: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Тимур Абдрахманов</b>
                <span style={{ fontSize: '14px', color: '#5B6B8C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Встречаемся у входа «Юг» в 18:00?
                </span>
              </span>
              <span style={{ flexShrink: '0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#8E9BB5' }}>11:20</span>
                <span
                  style={{
                    minWidth: '22px',
                    height: '22px',
                    padding: '0 6px',
                    boxSizing: 'border-box',
                    borderRadius: '11px',
                    background: '#129ED9',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  2
                </span>
              </span>
            </Link>
            <Link
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '18px',
                background: 'transparent',
                color: '#172A51',
                textDecoration: 'none',
              }}
              href="/messages"
            >
              <span style={{ position: 'relative', flexShrink: '0', width: '48px', height: '48px', display: 'inline-flex' }}>
                <span
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    background: '#E7F5FB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#0B7DB0' }}>
                    Е
                  </span>
                </span>
              </span>
              <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <b style={{ fontSize: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Ерлан Тулегенов</b>
                <span style={{ fontSize: '14px', color: '#5B6B8C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  📷 Фото · Выезд в Алматы был огонь
                </span>
              </span>
              <span style={{ flexShrink: '0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#8E9BB5' }}>вчера</span>
                <span
                  style={{
                    minWidth: '22px',
                    height: '22px',
                    padding: '0 6px',
                    boxSizing: 'border-box',
                    borderRadius: '11px',
                    background: '#129ED9',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  1
                </span>
              </span>
            </Link>
            <Link
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '18px',
                background: 'transparent',
                color: '#172A51',
                textDecoration: 'none',
              }}
              href="/messages"
            >
              <span style={{ position: 'relative', flexShrink: '0', width: '48px', height: '48px', display: 'inline-flex' }}>
                <span
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    background: '#EEF3F8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#5B6B8C' }}>
                    С
                  </span>
                </span>
              </span>
              <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <b style={{ fontSize: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Сабина Ергали</b>
                <span style={{ fontSize: '14px', color: '#5B6B8C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  <b style={{ color: '#172A51', fontWeight: '600' }}>Вы:</b> 🔥🔥🔥
                </span>
              </span>
              <span style={{ flexShrink: '0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#8E9BB5' }}>
                  <Icon name="tick-double-02" size={16} weight={2} color="#129ED9" />
                  вчера
                </span>
              </span>
            </Link>
            <Link
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '18px',
                background: 'transparent',
                color: '#172A51',
                textDecoration: 'none',
              }}
              href="/messages"
            >
              <span style={{ position: 'relative', flexShrink: '0', width: '48px', height: '48px', display: 'inline-flex' }}>
                <span
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    background: '#FFF1D6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#9A6200' }}>
                    М
                  </span>
                </span>
              </span>
              <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <b style={{ fontSize: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Мадина Жумабаева</b>
                <span style={{ fontSize: '14px', color: '#5B6B8C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Спасибо за шарф! Ношу на каждый матч
                </span>
              </span>
              <span style={{ flexShrink: '0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#8E9BB5' }}>пн</span>
              </span>
            </Link>
            <Link
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '18px',
                background: 'transparent',
                color: '#172A51',
                textDecoration: 'none',
              }}
              href="/messages"
            >
              <span style={{ position: 'relative', flexShrink: '0', width: '48px', height: '48px', display: 'inline-flex' }}>
                <span
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    background: '#172A51',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#FFFFFF' }}>
                    Д
                  </span>
                </span>
              </span>
              <span style={{ flexGrow: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <b style={{ fontSize: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Данияр Касымов</b>
                <span style={{ fontSize: '14px', color: '#5B6B8C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Ок, до субботы</span>
              </span>
              <span style={{ flexShrink: '0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', color: '#8E9BB5' }}>20 нояб</span>
              </span>
            </Link>
          </aside>
          <div
            style={{
              position: 'relative',
              flex: '1 1 auto',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              background: 'linear-gradient(180deg, #E4EEF7 0%, #F2F6FA 45%)',
            }}
            className="sc-msg-pane"
          >
            <Star w={160} h={160} fill="rgba(18, 158, 217, 0.07)" style={{ position: 'absolute', right: '-40px', top: '120px' }} keepRatio />
            <div
              style={{
                position: 'relative',
                padding: '16px 24px',
                background: 'rgba(255,255,255,0.9)',
                borderBottom: '1px solid #EEF3F8',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <Link
                style={{ display: 'flex', alignItems: 'center', gap: '12px', flexGrow: '1', color: '#172A51', textDecoration: 'none' }}
                href="/fans/fan/friend"
              >
                <span style={{ position: 'relative', flexShrink: '0', width: '48px', height: '48px', display: 'inline-flex' }}>
                  <span
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      background: '#FDE6E7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#B0263A' }}>
                      А
                    </span>
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      right: '0',
                      bottom: '0',
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: '#1DB45A',
                      border: '2px solid #FFFFFF',
                      boxSizing: 'border-box',
                    }}
                    aria-label="в сети"
                  />
                </span>
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <b style={{ fontSize: '18px' }}>Аружан Сейткали</b>
                  <span style={{ fontSize: '14px', color: '#1DB45A' }}>в сети · Фан-сектор «Юг»</span>
                </span>
              </Link>
              <button
                style={{
                  flexShrink: '0',
                  width: '44px',
                  height: '44px',
                  borderRadius: '14px',
                  border: '0',
                  background: '#F2F6FA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: '0',
                }}
                type="button"
                aria-label="Поиск в чате"
              >
                <Icon name="search-01" size={20} weight={1.8} color="#172A51" />
              </button>
              <button
                style={{
                  flexShrink: '0',
                  width: '44px',
                  height: '44px',
                  borderRadius: '14px',
                  border: '0',
                  background: '#F2F6FA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: '0',
                }}
                type="button"
                aria-label="Ещё"
              >
                <Icon name="more-vertical" size={20} weight={1.8} color="#172A51" />
              </button>
            </div>
            <div
              style={{
                position: 'relative',
                flexGrow: '1',
                minHeight: '0',
                padding: '20px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                gap: '8px',
                overflow: 'hidden',
              }}
              className="cm"
            >
              <span
                style={{
                  alignSelf: 'center',
                  height: '26px',
                  padding: '0 12px',
                  borderRadius: '13px',
                  background: 'rgba(23, 42, 81, 0.08)',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#5B6B8C',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                Сегодня
              </span>
              <div style={{ position: 'relative', alignSelf: 'flex-start', maxWidth: '290px' }}>
                <div
                  style={{
                    padding: '9px 12px 7px 14px',
                    borderRadius: '20px 20px 20px 6px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                    fontSize: '16px',
                    lineHeight: '1.4',
                  }}
                >
                  <span>Привет! Ты на «Кайрата» идёшь?</span>
                  <span style={{ float: 'right', margin: '6px 0 0 10px', fontSize: '11px', color: '#8E9BB5' }}>12:31</span>
                </div>
              </div>
              <div style={{ alignSelf: 'flex-end', maxWidth: '290px' }}>
                <div
                  style={{
                    padding: '9px 12px 7px 14px',
                    borderRadius: '20px 20px 6px 20px',
                    background: '#0B7DB0',
                    color: '#FFFFFF',
                    fontSize: '16px',
                    lineHeight: '1.4',
                  }}
                >
                  <span>Конечно! Уже взял в фан-сектор 🔥</span>
                  <span
                    style={{
                      float: 'right',
                      margin: '6px 0 0 10px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      fontSize: '11px',
                      color: 'rgba(255, 255, 255, 0.75)',
                    }}
                  >
                    12:32
                    <Icon name="tick-double-02" size={16} weight={2} color="#BFE6F7" />
                  </span>
                </div>
              </div>
              <div
                style={{
                  alignSelf: 'flex-end',
                  width: '260px',
                  padding: '8px',
                  borderRadius: '20px 20px 6px 20px',
                  background: '#0B7DB0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <Link
                  style={{
                    padding: '12px',
                    borderRadius: '14px',
                    background: '#FFFFFF',
                    color: '#172A51',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                  href="/tickets"
                >
                  <span style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.06em', color: '#5B6B8C' }}>МАТЧ · ПРЕМЬЕР-ЛИГА</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img style={{ width: '24px', height: '29px', objectFit: 'contain' }} src={asset('/img/crest.png')} alt="" />
                    <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '18px', fontWeight: '600', lineHeight: '1' }}>ORDA — КАЙРАТ</span>
                    <img style={{ width: '24px', height: '29px', objectFit: 'contain', marginLeft: 'auto' }} src={asset('/img/club-kairat.webp')} alt="" />
                  </span>
                  <span style={{ fontSize: '13px', color: '#5B6B8C' }}>25 октября, 19:00 · Фан-сектор «Юг»</span>
                  <span
                    style={{
                      height: '34px',
                      borderRadius: '10px',
                      background: '#E7F5FB',
                      color: '#0B7DB0',
                      fontSize: '14px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                    }}
                  >
                    <Icon name="ticket-01" size={16} weight={1.8} color="#0B7DB0" />
                    Купить билет рядом
                  </span>
                </Link>
                <span
                  style={{ padding: '0 6px 2px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#FFFFFF', fontSize: '15px' }}
                >
                  Идём вместе? ⚽
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontSize: '11px', color: 'rgba(255,255,255,0.75)' }}>
                    12:32
                    <Icon name="tick-double-02" size={16} weight={2} color="#BFE6F7" />
                  </span>
                </span>
              </div>
              <div style={{ position: 'relative', alignSelf: 'flex-start', maxWidth: '290px', marginBottom: '12px' }}>
                <div
                  style={{
                    padding: '9px 12px 7px 14px',
                    borderRadius: '20px 20px 20px 6px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                    fontSize: '16px',
                    lineHeight: '1.4',
                  }}
                >
                  <img
                    style={{ display: 'block', width: '260px', height: '170px', margin: '-5px -8px 8px -10px', borderRadius: '16px', objectFit: 'cover' }}
                    src={asset('/img/video-goal.webp')}
                    alt="Игроки ORDA празднуют гол"
                  />
                  <span>Поймала момент с трибуны 😍</span>
                  <span style={{ float: 'right', margin: '6px 0 0 10px', fontSize: '11px', color: '#8E9BB5' }}>12:40</span>
                </div>
                <span
                  style={{
                    position: 'absolute',
                    left: '10px',
                    bottom: '-14px',
                    height: '26px',
                    padding: '0 8px',
                    borderRadius: '13px',
                    background: '#FFFFFF',
                    border: '1px solid #DCE3EE',
                    fontSize: '13px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    boxShadow: '0 2px 6px rgba(23, 42, 81, 0.1)',
                  }}
                >
                  ❤️ 1
                </span>
              </div>
              <div style={{ position: 'relative', alignSelf: 'flex-start', maxWidth: '290px' }}>
                <div
                  style={{
                    padding: '9px 12px 7px 14px',
                    borderRadius: '20px 20px 20px 6px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                    fontSize: '16px',
                    lineHeight: '1.4',
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      margin: '0 -4px 6px -6px',
                      padding: '6px 10px',
                      borderRadius: '10px',
                      background: '#E7F5FB',
                      borderLeft: '3px solid #129ED9',
                      fontSize: '13px',
                      lineHeight: '1.3',
                    }}
                  >
                    <b style={{ display: 'block', color: '#129ED9' }}>Вы</b>
                    <span style={{ color: '#172A51' }}>Уже взял в фан-сектор 🔥</span>
                  </span>
                  <span>Возьму рядом с тобой, какой ряд?</span>
                  <span style={{ float: 'right', margin: '6px 0 0 10px', fontSize: '11px', color: '#8E9BB5' }}>12:43</span>
                </div>
              </div>
              <div style={{ alignSelf: 'flex-end', maxWidth: '290px' }}>
                <div
                  style={{
                    padding: '9px 12px 7px 14px',
                    borderRadius: '20px 20px 6px 20px',
                    background: '#0B7DB0',
                    color: '#FFFFFF',
                    fontSize: '16px',
                    lineHeight: '1.4',
                  }}
                >
                  <span>4 ряд, место 12 😉</span>
                  <span
                    style={{
                      float: 'right',
                      margin: '6px 0 0 10px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      fontSize: '11px',
                      color: 'rgba(255, 255, 255, 0.75)',
                    }}
                  >
                    12:44
                    <Icon name="tick-double-02" size={16} weight={2} color="#BFE6F7" />
                  </span>
                </div>
              </div>
            </div>
            <div
              style={{
                position: 'relative',
                padding: '14px 24px 18px',
                background: '#FFFFFF',
                borderTop: '1px solid #EEF3F8',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <button
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  border: '0',
                  background: '#E7F5FB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                type="button"
                aria-label="Прикрепить"
              >
                <Icon name="add-01" size={22} weight={2} color="#0B7DB0" />
              </button>
              <div
                style={{
                  flexGrow: '1',
                  height: '52px',
                  boxSizing: 'border-box',
                  padding: '4px 4px 4px 18px',
                  borderRadius: '26px',
                  border: '1.5px solid #129ED9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span style={{ flexGrow: '1', fontSize: '16px' }}>
                  Встречаемся у входа «Юг» в 18:00
                  <span style={{ display: 'inline-block', width: '2px', height: '18px', marginLeft: '1px', verticalAlign: '-3px', background: '#129ED9' }} />
                </span>
                <Icon name="smile" size={22} weight={1.8} color="#5B6B8C" />
                <button
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    border: '0',
                    background: '#0B7DB0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                  type="button"
                  aria-label="Отправить"
                >
                  <Icon name="sent" size={20} weight={1.8} color="#FFFFFF" />
                </button>
              </div>
            </div>
            <span
              style={{
                position: 'absolute',
                left: '28px',
                bottom: '96px',
                fontSize: '13px',
                color: '#5B6B8C',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span style={{ display: 'flex', gap: '3px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#8E9BB5', animation: 'ai-dot 1.2s infinite' }} />
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#8E9BB5', animation: 'ai-dot 1.2s .15s infinite' }} />
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#8E9BB5', animation: 'ai-dot 1.2s .3s infinite' }} />
              </span>
            </span>
          </div>
        </section>
        <div style={{ position: 'absolute', right: '32px', top: '790px', zIndex: '30' }} />
      </div>
    </>
  );
}
