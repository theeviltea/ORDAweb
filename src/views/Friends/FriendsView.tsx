'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { Star } from '@/components/Star';
import { FanCardInnerView } from '@/views/FanCardInner/FanCardInnerView';
import { useDC } from '@/lib/dc';
import { vals, tick } from './Friends.vals';
import './Friends.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function FriendsView(props: {}) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '1780px',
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
                <span style={{ color: '#CFE3F2' }}>Друзья</span>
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
                Друзья
              </h1>
              <span style={{ fontSize: '18px', color: '#CFE3F2', maxWidth: '560px', lineHeight: '1.4' }}>
                Добавляйте болельщиков с трибуны, договаривайтесь о матчах и пишите друг другу.
              </span>
            </div>
            <label
              style={{
                width: '460px',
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
              <span style={{ fontSize: '17px', color: '#CFE3F2' }}>Имя, фамилия или ORDA ID</span>
            </label>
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
          aria-label="Друзья"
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
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }} role="tablist">
              <Link
                style={{
                  height: '44px',
                  padding: '0 18px',
                  borderRadius: '22px',
                  background: '#172A51',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  textDecoration: 'none',
                }}
                href="/fans/friends"
                role="tab"
                aria-selected="true"
              >
                Друзья · 24
              </Link>
              <Link
                style={{
                  height: '44px',
                  padding: '0 18px',
                  borderRadius: '22px',
                  background: '#EEF3F8',
                  color: '#172A51',
                  fontSize: '16px',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  textDecoration: 'none',
                }}
                href="/fans/friends"
                role="tab"
                aria-selected="false"
              >
                Заявки
                <span
                  style={{
                    minWidth: '22px',
                    height: '22px',
                    padding: '0 6px',
                    boxSizing: 'border-box',
                    borderRadius: '11px',
                    background: '#E30512',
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
              </Link>
              <Link
                style={{
                  height: '44px',
                  padding: '0 18px',
                  borderRadius: '22px',
                  background: '#EEF3F8',
                  color: '#172A51',
                  fontSize: '16px',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  textDecoration: 'none',
                }}
                href="/fans/friends"
                role="tab"
                aria-selected="false"
              >
                Поиск болельщиков
              </Link>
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
                Заявки · 2
              </h2>
              <span style={{ fontSize: '15px', color: '#5B6B8C' }}>Заявка ждёт ответа 30 дней</span>
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div
                style={{ flex: '1 1 380px', padding: '18px', borderRadius: '24px', background: '#F2F6FA', display: 'flex', alignItems: 'center', gap: '16px' }}
                className="sc-req"
              >
                <Link
                  style={{ display: 'flex', alignItems: 'center', gap: '14px', flexGrow: '1', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                  href="/fans/fan/request"
                >
                  <span style={{ position: 'relative', flexShrink: '0', width: '64px', height: '64px', display: 'inline-flex' }}>
                    <span
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        background: '#FDE6E7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '27px', fontWeight: '600', lineHeight: '1', color: '#B0263A' }}>
                        А
                      </span>
                    </span>
                    <span
                      style={{
                        position: 'absolute',
                        right: '0',
                        bottom: '0',
                        width: '17px',
                        height: '17px',
                        borderRadius: '50%',
                        background: '#1DB45A',
                        border: '2px solid #F2F6FA',
                        boxSizing: 'border-box',
                      }}
                      aria-label="в сети"
                    />
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                    <span style={{ fontSize: '19px', fontWeight: '700' }}>Аружан Сейткали</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#5B6B8C' }}>
                      <img style={{ width: '16px', height: '16px', objectFit: 'contain' }} src={asset('/img/coin.webp')} alt="" />
                      <b style={{ color: '#172A51' }}>1 940</b> · ур. 18
                    </span>
                    <span style={{ fontSize: '14px', color: '#5B6B8C' }}>3 общих друга · 2 ч назад</span>
                  </span>
                </Link>
                <span style={{ display: 'flex', gap: '8px', flexShrink: '0' }}>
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
              <div
                style={{ flex: '1 1 380px', padding: '18px', borderRadius: '24px', background: '#F2F6FA', display: 'flex', alignItems: 'center', gap: '16px' }}
                className="sc-req"
              >
                <Link
                  style={{ display: 'flex', alignItems: 'center', gap: '14px', flexGrow: '1', minWidth: '0', color: '#172A51', textDecoration: 'none' }}
                  href="/fans/fan/request"
                >
                  <span style={{ position: 'relative', flexShrink: '0', width: '64px', height: '64px', display: 'inline-flex' }}>
                    <span
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        background: '#129ED9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '27px', fontWeight: '600', lineHeight: '1', color: '#FFFFFF' }}>
                        Н
                      </span>
                    </span>
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                    <span style={{ fontSize: '19px', fontWeight: '700' }}>Нурсултан Оспанов</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#5B6B8C' }}>
                      <img style={{ width: '16px', height: '16px', objectFit: 'contain' }} src={asset('/img/coin.webp')} alt="" />
                      <b style={{ color: '#172A51' }}>410</b> · ур. 7
                    </span>
                    <span style={{ fontSize: '14px', color: '#5B6B8C' }}>1 общий друг · вчера</span>
                  </span>
                </Link>
                <span style={{ display: 'flex', gap: '8px', flexShrink: '0' }}>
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
                Мои друзья · 24
              </h2>
              <Link
                style={{ fontSize: '16px', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                href="/fans/friends"
              >
                Все друзья
                <Icon name="arrow-right-01" size={18} weight={2} color="#0B7DB0" />
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '16px' }} className="sc-grid6">
              <FanCardInnerView fan="tim" rel="friend" />
              <FanCardInnerView fan="aru" rel="friend" />
              <FanCardInnerView fan="erl" rel="friend" />
              <FanCardInnerView fan="sab" rel="friend" />
              <FanCardInnerView fan="mad" rel="friend" />
              <FanCardInnerView fan="dan" rel="friend" />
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
                Возможно, вы знакомы
              </h2>
              <span style={{ fontSize: '15px', color: '#5B6B8C' }}>Общие друзья и ваш сектор на стадионе</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '16px' }} className="sc-grid6">
              <FanCardInnerView fan="ali" rel="none" />
              <FanCardInnerView fan="erb" rel="none" />
              <FanCardInnerView fan="nur" rel="incoming" />
              <FanCardInnerView fan="dan" rel="sent" />
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '20px',
                  borderRadius: '20px',
                  background: 'linear-gradient(150deg, #172A51 0%, #0B3A6B 70%, #0B7DB0 140%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  gridColumn: 'span 2',
                }}
              >
                <Star w={120} h={120} fill="rgba(18, 158, 217, 0.3)" style={{ position: 'absolute', right: '-30px', top: '-30px' }} keepRatio />
                <span
                  style={{
                    position: 'relative',
                    fontFamily: "'SO Sporty', 'Oswald', sans-serif",
                    fontSize: '28px',
                    fontWeight: '600',
                    lineHeight: '1',
                    textTransform: 'uppercase',
                  }}
                >
                  Болеть вместе веселее
                </span>
                <span style={{ position: 'relative', fontSize: '15px', lineHeight: '1.4', color: '#CFE3F2' }}>
                  Позовите друга в ORDA — +100 баллов, когда он зарегистрируется
                </span>
                <span
                  style={{
                    position: 'relative',
                    marginTop: 'auto',
                    alignSelf: 'flex-start',
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '14px',
                    background: '#FFFFFF',
                    color: '#172A51',
                    fontSize: '15px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Icon name="share-08" size={18} weight={1.8} color="#172A51" />
                  Пригласить друга
                </span>
              </div>
            </div>
          </div>
        </section>
        <div style={{ position: 'absolute', right: '32px', top: '790px', zIndex: '30' }} />
      </div>
    </>
  );
}
