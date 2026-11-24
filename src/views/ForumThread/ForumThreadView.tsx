'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { Star } from '@/components/Star';
import { useDC } from '@/lib/dc';
import { vals, tick } from './ForumThread.vals';
import './ForumThread.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ForumThreadView(props: {}) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '2580px',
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
            padding: '36px 0 32px',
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
                <Link style={{ color: '#7FA3C9', textDecoration: 'none' }} href="/fans">
                  Фан-зона
                </Link>
                <Icon name="arrow-right-01" size={14} weight={2} color="#7FA3C9" />
                <Link style={{ color: '#7FA3C9', textDecoration: 'none' }} href="/fans/forum">
                  Форум
                </Link>
                <Icon name="arrow-right-01" size={14} weight={2} color="#7FA3C9" />
                <span style={{ color: '#CFE3F2' }}>Матчи</span>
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
                Матчи
              </h1>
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
          aria-label="Обсуждение"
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
              <div style={{ flex: '1 1 auto', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <article style={{ padding: '28px', borderRadius: '28px', background: '#F2F6FA', display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                    <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '13px', fontWeight: '700', color: '#C8040F' }}>
                      <Icon name="fire" size={15} weight={2} color="#C8040F" />
                      Горячее
                    </span>
                  </span>
                  <h1 style={{ margin: '0', fontSize: '36px', fontWeight: '700', lineHeight: '1.15' }}>Кто был лучшим на поле против «Кайрата»?</h1>
                  <Link
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                    href="/fans/fan"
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
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '20px', fontWeight: '600', lineHeight: '1', color: '#14804A' }}
                        >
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
                          border: '2px solid #FFFFFF',
                          boxSizing: 'border-box',
                        }}
                        aria-label="в сети"
                      />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                        Тимур Абдрахманов
                      </span>
                      <span style={{ fontSize: '12px', color: '#8E9BB5' }}>Ур. 31 · 2 ч назад</span>
                    </span>
                  </Link>
                  <p style={{ margin: '0', fontSize: '18px', lineHeight: '1.55', color: '#33415F', maxWidth: '760px' }}>
                    Как по мне, Эвертон сделал игру: гол, ассист и ещё отрабатывал в обороне. Но вратарь тоже вытащил два мёртвых мяча в концовке. Кого бы вы
                    назвали игроком матча и почему?
                  </p>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '14px', borderTop: '1px solid #DCE3EE' }}>
                    <button
                      style={{
                        height: '32px',
                        padding: '0 10px',
                        borderRadius: '16px',
                        border: '0',
                        background: 'transparent',
                        color: '#5B6B8C',
                        fontFamily: 'inherit',
                        fontSize: '14px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-pressed="false"
                      aria-label="Нравится"
                    >
                      <Icon name="favourite" size={18} weight={1.8} color="#5B6B8C" />
                      112
                    </button>
                    <span
                      style={{
                        height: '32px',
                        padding: '0 10px',
                        borderRadius: '16px',
                        background: '#E7F5FB',
                        border: '1.5px solid #7CC6E9',
                        boxSizing: 'border-box',
                        fontSize: '14px',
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
                        height: '32px',
                        padding: '0 10px',
                        borderRadius: '16px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '14px',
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
                        height: '32px',
                        padding: '0 10px',
                        borderRadius: '16px',
                        background: '#F2F6FA',
                        border: '1.5px solid transparent',
                        boxSizing: 'border-box',
                        fontSize: '14px',
                        fontWeight: '700',
                        color: '#5B6B8C',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      👏 9
                    </span>
                    <button
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '16px',
                        border: '0',
                        background: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      type="button"
                      aria-label="Добавить реакцию"
                    >
                      <Icon name="smile-plus" size={18} weight={1.8} color="#5B6B8C" />
                    </button>
                    <span style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
                      <button
                        style={{
                          flexShrink: '0',
                          width: '40px',
                          height: '40px',
                          borderRadius: '13px',
                          border: '0',
                          background: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          padding: '0',
                        }}
                        type="button"
                        aria-label="Подписаться"
                      >
                        <Icon name="notification-01" size={18} weight={1.8} color="#172A51" />
                      </button>
                      <button
                        style={{
                          flexShrink: '0',
                          width: '40px',
                          height: '40px',
                          borderRadius: '13px',
                          border: '0',
                          background: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          padding: '0',
                        }}
                        type="button"
                        aria-label="Поделиться"
                      >
                        <Icon name="share-08" size={18} weight={1.8} color="#172A51" />
                      </button>
                    </span>
                  </span>
                </article>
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
                    Ответы · 48
                  </h2>
                  <button
                    style={{
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '20px',
                      border: '0',
                      background: '#E3EAF3',
                      color: '#172A51',
                      fontFamily: 'inherit',
                      fontSize: '15px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                    type="button"
                  >
                    Лучшие
                    <Icon name="arrow-down-01" size={16} weight={2} color="#172A51" />
                  </button>
                </div>
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '24px',
                    border: '1.5px solid #129ED9',
                    boxShadow: '0 0 0 4px rgba(18, 158, 217, 0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      height: '36px',
                      padding: '0 4px 0 12px',
                      borderRadius: '10px',
                      background: '#E7F5FB',
                      borderLeft: '3px solid #129ED9',
                      fontSize: '14px',
                      color: '#5B6B8C',
                    }}
                  >
                    <Icon name="mail-reply-01" size={16} weight={1.8} color="#0B7DB0" />
                    Ответ для <b style={{ color: '#0B7DB0' }}>Ерлан Т.</b>
                    <button
                      style={{
                        marginLeft: 'auto',
                        width: '30px',
                        height: '30px',
                        border: '0',
                        background: 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      type="button"
                      aria-label="Отменить ответ"
                    >
                      <Icon name="cancel-01" size={16} weight={2} color="#5B6B8C" />
                    </button>
                  </span>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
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
                        <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={asset('/img/avatar.webp')} alt="" />
                      </span>
                    </span>
                    <span style={{ flexGrow: '1', minHeight: '60px', fontSize: '16px', lineHeight: '1.45', paddingTop: '10px' }}>
                      <b style={{ color: '#0B7DB0' }}>@Ерлан</b> плюсую, а гол со штрафного вообще лучший в сезоне
                      <span
                        style={{ display: 'inline-block', width: '2px', height: '18px', marginLeft: '1px', verticalAlign: '-3px', background: '#129ED9' }}
                      />
                    </span>
                  </div>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      style={{
                        flexShrink: '0',
                        width: '40px',
                        height: '40px',
                        borderRadius: '13px',
                        border: '0',
                        background: '#F2F6FA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        padding: '0',
                      }}
                      type="button"
                      aria-label="Фото"
                    >
                      <Icon name="image-01" size={18} weight={1.8} color="#5B6B8C" />
                    </button>
                    <button
                      style={{
                        flexShrink: '0',
                        width: '40px',
                        height: '40px',
                        borderRadius: '13px',
                        border: '0',
                        background: '#F2F6FA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        padding: '0',
                      }}
                      type="button"
                      aria-label="Эмодзи"
                    >
                      <Icon name="smile" size={18} weight={1.8} color="#5B6B8C" />
                    </button>
                    <span style={{ marginLeft: 'auto', fontSize: '13px', color: '#8E9BB5' }}>63 / 3000</span>
                    <button
                      style={{
                        height: '44px',
                        padding: '0 16px',
                        borderRadius: '14px',
                        border: 'none',
                        boxSizing: 'border-box',
                        background: '#0B7DB0',
                        color: '#FFFFFF',
                        fontFamily: 'inherit',
                        fontSize: '15px',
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
                      <Icon name="sent" size={18} weight={1.9} color="#FFFFFF" />
                      Ответить
                    </button>
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                    <Link
                      style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                      href="/fans/fan"
                    >
                      <span
                        style={{
                          flexShrink: '0',
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: '#FFFFFF',
                          border: '1px solid #DCE3EE',
                          boxSizing: 'border-box',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <img style={{ width: '20px', height: '24px', objectFit: 'contain' }} src={asset('/img/crest.png')} alt="" />
                      </span>
                      <span style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                          ФК «Ордабасы»
                          <Icon name="checkmark-badge-01" size={16} weight={2} color="#129ED9" />
                          <span
                            style={{
                              height: '20px',
                              padding: '0 7px',
                              borderRadius: '6px',
                              background: '#172A51',
                              color: '#FFFFFF',
                              fontSize: '11px',
                              fontWeight: '700',
                              display: 'inline-flex',
                              alignItems: 'center',
                              flexShrink: '0',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            Ответ клуба
                          </span>
                        </span>
                        <span style={{ fontSize: '12px', color: '#8E9BB5' }}>1 ч назад</span>
                      </span>
                    </Link>
                    <button
                      style={{
                        flexShrink: '0',
                        width: '32px',
                        height: '32px',
                        border: '0',
                        background: 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-label="Ещё"
                    >
                      <Icon name="more-horizontal" size={18} weight={1.8} color="#8E9BB5" />
                    </button>
                  </span>
                  <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#33415F' }}>
                    Спасибо за обсуждение! Голосуйте в опросе «Игрок матча» — победитель получит приз от клуба на следующей домашней игре 🏆
                  </span>
                  <Link
                    style={{
                      padding: '10px 12px',
                      borderRadius: '14px',
                      background: '#F2F6FA',
                      border: '1px solid #DCE3EE',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      color: '#172A51',
                      textDecoration: 'none',
                    }}
                    href="/fans"
                  >
                    <span
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: '#E7F5FB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="check-list" size={20} weight={1.8} color="#129ED9" />
                    </span>
                    <span style={{ flexGrow: '1', display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '15px', fontWeight: '700' }}>Опрос «Игрок матча»</span>
                      <span style={{ fontSize: '12px', color: '#5B6B8C' }}>Голосование до 23:59 · 1 204 голоса</span>
                    </span>
                    <Icon name="arrow-right-01" size={18} weight={1.8} color="#8E9BB5" />
                  </Link>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', marginLeft: '-8px' }}>
                    <button
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '16px',
                        border: '0',
                        background: 'transparent',
                        color: '#5B6B8C',
                        fontFamily: 'inherit',
                        fontSize: '13px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-pressed="false"
                      aria-label="Нравится"
                    >
                      <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />
                      86
                    </button>
                    <button
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '14px',
                        border: '0',
                        background: '#F2F6FA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-label="Добавить реакцию"
                    >
                      <Icon name="smile-plus" size={16} weight={1.8} color="#5B6B8C" />
                    </button>
                    <button
                      style={{
                        marginLeft: 'auto',
                        height: '28px',
                        padding: '0 8px',
                        border: '0',
                        background: 'transparent',
                        color: '#0B7DB0',
                        fontFamily: 'inherit',
                        fontSize: '13px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                      onClick={v.replyTo}
                    >
                      <Icon name="mail-reply-01" size={16} weight={1.8} color="#0B7DB0" />
                      Ответить
                    </button>
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                    <Link
                      style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                      href="/fans/fan"
                    >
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
                      <span style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                          Ерлан Тулегенов
                        </span>
                        <span style={{ fontSize: '12px', color: '#8E9BB5' }}>Ур. 24 · 1 ч назад</span>
                      </span>
                    </Link>
                    <button
                      style={{
                        flexShrink: '0',
                        width: '32px',
                        height: '32px',
                        border: '0',
                        background: 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-label="Ещё"
                    >
                      <Icon name="more-horizontal" size={18} weight={1.8} color="#8E9BB5" />
                    </button>
                  </span>
                  <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#33415F' }}>
                    Эвертон, без вариантов. Гол и ассист, плюс отработал в обороне. Таких матчей у него в сезоне было три, и все мы выиграли.
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', marginLeft: '-8px' }}>
                    <button
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '16px',
                        border: '0',
                        background: '#FDE6E7',
                        color: '#E30512',
                        fontFamily: 'inherit',
                        fontSize: '13px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-pressed="true"
                      aria-label="Нравится"
                    >
                      <Icon name="favourite" size={16} weight={1.8} color="#E30512" filled />
                      34
                    </button>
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
                      ⚽ 5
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
                      💯 3
                    </span>
                    <button
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '14px',
                        border: '0',
                        background: '#F2F6FA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-label="Добавить реакцию"
                    >
                      <Icon name="smile-plus" size={16} weight={1.8} color="#5B6B8C" />
                    </button>
                    <button
                      style={{
                        marginLeft: 'auto',
                        height: '28px',
                        padding: '0 8px',
                        border: '0',
                        background: 'transparent',
                        color: '#0B7DB0',
                        fontFamily: 'inherit',
                        fontSize: '13px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                      onClick={v.replyTo}
                    >
                      <Icon name="mail-reply-01" size={16} weight={1.8} color="#0B7DB0" />
                      Ответить
                    </button>
                  </span>
                  <div
                    style={{ marginTop: '4px', paddingLeft: '14px', borderLeft: '2px solid #DCE3EE', display: 'flex', flexDirection: 'column', gap: '14px' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                        <Link
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                          href="/fans/fan"
                        >
                          <span style={{ position: 'relative', flexShrink: '0', width: '32px', height: '32px', display: 'inline-flex' }}>
                            <span
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                background: '#FDE6E7',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                                  fontSize: '13px',
                                  fontWeight: '600',
                                  lineHeight: '1',
                                  color: '#B0263A',
                                }}
                              >
                                А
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
                          <span style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '15px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                              Аружан С.
                            </span>
                            <span style={{ fontSize: '12px', color: '#8E9BB5' }}>Ур. 18 · 1 ч назад</span>
                          </span>
                        </Link>
                        <button
                          style={{
                            flexShrink: '0',
                            width: '32px',
                            height: '32px',
                            border: '0',
                            background: 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                          type="button"
                          aria-label="Ещё"
                        >
                          <Icon name="more-horizontal" size={18} weight={1.8} color="#8E9BB5" />
                        </button>
                      </span>
                      <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#33415F' }}>
                        <b style={{ color: '#0B7DB0' }}>@Ерлан</b> согласна! Но и Шайзада вытащил минимум два мёртвых — без него было бы 1:1
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', marginLeft: '-8px' }}>
                        <button
                          style={{
                            height: '28px',
                            padding: '0 8px',
                            borderRadius: '16px',
                            border: '0',
                            background: 'transparent',
                            color: '#5B6B8C',
                            fontFamily: 'inherit',
                            fontSize: '13px',
                            fontWeight: '700',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            cursor: 'pointer',
                          }}
                          type="button"
                          aria-pressed="false"
                          aria-label="Нравится"
                        >
                          <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />
                          12
                        </button>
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
                          🧤 4
                        </span>
                        <button
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '14px',
                            border: '0',
                            background: '#F2F6FA',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                          type="button"
                          aria-label="Добавить реакцию"
                        >
                          <Icon name="smile-plus" size={16} weight={1.8} color="#5B6B8C" />
                        </button>
                        <button
                          style={{
                            marginLeft: 'auto',
                            height: '28px',
                            padding: '0 8px',
                            border: '0',
                            background: 'transparent',
                            color: '#0B7DB0',
                            fontFamily: 'inherit',
                            fontSize: '13px',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            cursor: 'pointer',
                          }}
                          type="button"
                          onClick={v.replyTo}
                        >
                          <Icon name="mail-reply-01" size={16} weight={1.8} color="#0B7DB0" />
                          Ответить
                        </button>
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                        <Link
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                          href="/fans/fan"
                        >
                          <span style={{ position: 'relative', flexShrink: '0', width: '32px', height: '32px', display: 'inline-flex' }}>
                            <span
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                background: '#E3F6EC',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                                  fontSize: '13px',
                                  fontWeight: '600',
                                  lineHeight: '1',
                                  color: '#14804A',
                                }}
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
                          <span style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '15px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                              Тимур А.
                              <span
                                style={{
                                  height: '20px',
                                  padding: '0 7px',
                                  borderRadius: '6px',
                                  background: '#E7F5FB',
                                  color: '#0B7DB0',
                                  fontSize: '11px',
                                  fontWeight: '700',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  flexShrink: '0',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                Автор
                              </span>
                            </span>
                            <span style={{ fontSize: '12px', color: '#8E9BB5' }}>Ур. 31 · 40 мин назад</span>
                          </span>
                        </Link>
                        <button
                          style={{
                            flexShrink: '0',
                            width: '32px',
                            height: '32px',
                            border: '0',
                            background: 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                          type="button"
                          aria-label="Ещё"
                        >
                          <Icon name="more-horizontal" size={18} weight={1.8} color="#8E9BB5" />
                        </button>
                      </span>
                      <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#33415F' }}>
                        <b style={{ color: '#0B7DB0' }}>@Аружан</b> справедливо, давайте в опросе «Игрок матча» обоих поддержим 😄
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', marginLeft: '-8px' }}>
                        <button
                          style={{
                            height: '28px',
                            padding: '0 8px',
                            borderRadius: '16px',
                            border: '0',
                            background: 'transparent',
                            color: '#5B6B8C',
                            fontFamily: 'inherit',
                            fontSize: '13px',
                            fontWeight: '700',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            cursor: 'pointer',
                          }}
                          type="button"
                          aria-pressed="false"
                          aria-label="Нравится"
                        >
                          <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />7
                        </button>
                        <button
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '14px',
                            border: '0',
                            background: '#F2F6FA',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                          type="button"
                          aria-label="Добавить реакцию"
                        >
                          <Icon name="smile-plus" size={16} weight={1.8} color="#5B6B8C" />
                        </button>
                        <button
                          style={{
                            marginLeft: 'auto',
                            height: '28px',
                            padding: '0 8px',
                            border: '0',
                            background: 'transparent',
                            color: '#0B7DB0',
                            fontFamily: 'inherit',
                            fontSize: '13px',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            cursor: 'pointer',
                          }}
                          type="button"
                          onClick={v.replyTo}
                        >
                          <Icon name="mail-reply-01" size={16} weight={1.8} color="#0B7DB0" />
                          Ответить
                        </button>
                      </span>
                    </div>
                    <button
                      style={{
                        alignSelf: 'flex-start',
                        height: '32px',
                        padding: '0',
                        border: '0',
                        background: 'transparent',
                        color: '#0B7DB0',
                        fontFamily: 'inherit',
                        fontSize: '14px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                    >
                      <Icon name="arrow-down-01" size={16} weight={2} color="#0B7DB0" />
                      Ещё 3 ответа
                    </button>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                    boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                    <Link
                      style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                      href="/fans/fan"
                    >
                      <span style={{ position: 'relative', flexShrink: '0', width: '40px', height: '40px', display: 'inline-flex' }}>
                        <span
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            background: '#172A51',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <span
                            style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '17px', fontWeight: '600', lineHeight: '1', color: '#FFFFFF' }}
                          >
                            Д
                          </span>
                        </span>
                      </span>
                      <span style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                          Данияр Касымов
                        </span>
                        <span style={{ fontSize: '12px', color: '#8E9BB5' }}>Ур. 9 · 50 мин назад</span>
                      </span>
                    </Link>
                    <button
                      style={{
                        flexShrink: '0',
                        width: '32px',
                        height: '32px',
                        border: '0',
                        background: 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-label="Ещё"
                    >
                      <Icon name="more-horizontal" size={18} weight={1.8} color="#8E9BB5" />
                    </button>
                  </span>
                  <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#33415F' }}>
                    <span style={{ display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: '3', overflow: 'hidden' }}>
                      Спорно. Эвертон забил, но первые полчаса вообще терял мяч. Я бы отдал игрока матча центральному защитнику: три перехвата, ни одного
                      проигранного верхового. Плюс он начинал почти все атаки длинным пасом на фланг — посмотрите повтор, это было красиво.
                    </span>
                    <button
                      style={{
                        alignSelf: 'flex-start',
                        marginTop: '2px',
                        padding: '0',
                        border: '0',
                        background: 'transparent',
                        color: '#0B7DB0',
                        fontFamily: 'inherit',
                        fontSize: '14px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '2px',
                        cursor: 'pointer',
                      }}
                      type="button"
                    >
                      Показать полностью
                      <Icon name="arrow-down-01" size={16} weight={2} color="#0B7DB0" />
                    </button>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', marginLeft: '-8px' }}>
                    <button
                      style={{
                        height: '28px',
                        padding: '0 8px',
                        borderRadius: '16px',
                        border: '0',
                        background: 'transparent',
                        color: '#5B6B8C',
                        fontFamily: 'inherit',
                        fontSize: '13px',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-pressed="false"
                      aria-label="Нравится"
                    >
                      <Icon name="favourite" size={16} weight={1.8} color="#5B6B8C" />9
                    </button>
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
                      🤔 2
                    </span>
                    <button
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '14px',
                        border: '0',
                        background: '#F2F6FA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                      type="button"
                      aria-label="Добавить реакцию"
                    >
                      <Icon name="smile-plus" size={16} weight={1.8} color="#5B6B8C" />
                    </button>
                    <button
                      style={{
                        marginLeft: 'auto',
                        height: '28px',
                        padding: '0 8px',
                        border: '0',
                        background: 'transparent',
                        color: '#0B7DB0',
                        fontFamily: 'inherit',
                        fontSize: '13px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                      }}
                      type="button"
                      onClick={v.replyTo}
                    >
                      <Icon name="mail-reply-01" size={16} weight={1.8} color="#0B7DB0" />
                      Ответить
                    </button>
                  </span>
                </div>
                <div
                  style={{
                    padding: '14px 16px',
                    borderRadius: '20px',
                    background: 'transparent',
                    border: '1.5px dashed #DCE3EE',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '14px',
                    fontStyle: 'italic',
                    color: '#8E9BB5',
                  }}
                >
                  <Icon name="comment-block-01" size={20} weight={1.8} color="#8E9BB5" />
                  Ответ скрыт модератором: нарушение правил форума
                </div>
                <button
                  style={{
                    height: '52px',
                    borderRadius: '16px',
                    border: '0',
                    background: '#E7F5FB',
                    color: '#0B7DB0',
                    fontFamily: 'inherit',
                    fontSize: '16px',
                    fontWeight: '700',
                  }}
                  type="button"
                >
                  Показать ещё 44 ответа
                </button>
              </div>
              <aside style={{ flex: '0 0 320px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '22px', borderRadius: '24px', background: '#F2F6FA', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em', color: '#8E9BB5' }}>АВТОР ТЕМЫ</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ position: 'relative', flexShrink: '0', width: '56px', height: '56px', display: 'inline-flex' }}>
                      <span
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '50%',
                          overflow: 'hidden',
                          background: '#E3F6EC',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '24px', fontWeight: '600', lineHeight: '1', color: '#14804A' }}
                        >
                          Т
                        </span>
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          right: '0',
                          bottom: '0',
                          width: '15px',
                          height: '15px',
                          borderRadius: '50%',
                          background: '#1DB45A',
                          border: '2px solid #FFFFFF',
                          boxSizing: 'border-box',
                        }}
                        aria-label="в сети"
                      />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column' }}>
                      <b style={{ fontSize: '18px' }}>Тимур Абдрахманов</b>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#5B6B8C' }}>
                        <img style={{ width: '16px', height: '16px', objectFit: 'contain' }} src={asset('/img/coin.webp')} alt="" />
                        <b style={{ color: '#172A51' }}>5 870</b> · ур. 31
                      </span>
                    </span>
                  </span>
                  <span style={{ fontSize: '14px', color: '#5B6B8C' }}>86 полезных ответов · значок «Знаток»</span>
                  <span style={{ display: 'flex', gap: '8px' }}>
                    <Link
                      style={{
                        flex: '1',
                        height: '44px',
                        padding: '0 16px',
                        borderRadius: '14px',
                        border: '1.5px solid #DCE3EE',
                        boxSizing: 'border-box',
                        background: '#FFFFFF',
                        color: '#172A51',
                        fontFamily: 'inherit',
                        fontSize: '15px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '7px',
                        textDecoration: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                      href="/fans/fan/friend"
                    >
                      Профиль
                    </Link>
                    <Link
                      style={{
                        flex: '1',
                        height: '44px',
                        padding: '0 16px',
                        borderRadius: '14px',
                        border: 'none',
                        boxSizing: 'border-box',
                        background: '#E7F5FB',
                        color: '#0B7DB0',
                        fontFamily: 'inherit',
                        fontSize: '15px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '7px',
                        textDecoration: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                      href="/messages"
                    >
                      <Icon name="message-01" size={18} weight={1.9} color="#0B7DB0" />
                      Написать
                    </Link>
                  </span>
                </div>
                <div style={{ padding: '22px', borderRadius: '24px', background: '#F2F6FA', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span
                    style={{
                      fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                      fontSize: '24px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                    }}
                  >
                    Похожие темы
                  </span>
                  <Link
                    style={{
                      padding: '12px 0',
                      borderBottom: '1px solid #DCE3EE',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      color: '#172A51',
                      textDecoration: 'none',
                    }}
                    href="/fans/forum/thread"
                  >
                    <b style={{ fontSize: '15px', lineHeight: '1.3' }}>Матч-центр: ORDA — Кайрат, 25 октября</b>
                    <span style={{ fontSize: '13px', color: '#5B6B8C' }}>236 ответов</span>
                  </Link>
                  <Link
                    style={{
                      padding: '12px 0',
                      borderBottom: '1px solid #DCE3EE',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      color: '#172A51',
                      textDecoration: 'none',
                    }}
                    href="/fans/forum/thread"
                  >
                    <b style={{ fontSize: '15px', lineHeight: '1.3' }}>Схема 4-3-3 или 4-2-3-1 на выезде?</b>
                    <span style={{ fontSize: '13px', color: '#5B6B8C' }}>21 ответов</span>
                  </Link>
                  <Link
                    style={{ padding: '12px 0', display: 'flex', flexDirection: 'column', gap: '4px', color: '#172A51', textDecoration: 'none' }}
                    href="/fans/forum/thread"
                  >
                    <b style={{ fontSize: '15px', lineHeight: '1.3' }}>Лучший гол сезона — голосуем</b>
                    <span style={{ fontSize: '13px', color: '#5B6B8C' }}>58 ответов</span>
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
