'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { Star } from '@/components/Star';
import { useDC } from '@/lib/dc';
import { vals, tick } from './ForumNewSent.vals';
import './ForumNewSent.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ForumNewSentView(props: {}) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '1290px',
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
                <span style={{ color: '#CFE3F2' }}>Новая тема</span>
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
                Новая тема
              </h1>
              <span style={{ fontSize: '18px', color: '#CFE3F2', maxWidth: '560px', lineHeight: '1.4' }}>О чём хотите поговорить с болельщиками?</span>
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
          aria-label="Новая тема"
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
            <div
              style={{
                maxWidth: '620px',
                width: '100%',
                margin: '20px auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
                textAlign: 'center',
              }}
            >
              <span
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  background: '#E8F5EE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="checkmark-circle-02" size={48} weight={1.8} color="#137040" />
              </span>
              <span
                style={{ fontFamily: "'SO Sporty', 'Oswald', sans-serif", fontSize: '44px', fontWeight: '600', lineHeight: '1', textTransform: 'uppercase' }}
              >
                Тема на проверке
              </span>
              <span style={{ fontSize: '18px', lineHeight: '1.45', color: '#5B6B8C' }}>
                Обычно это занимает до 15 минут. Пришлём уведомление, когда тему опубликуют.
              </span>
              <span
                style={{
                  height: '40px',
                  padding: '0 16px',
                  borderRadius: '20px',
                  background: '#E7F5FB',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '15px',
                  fontWeight: '700',
                  color: '#0B7DB0',
                }}
              >
                <img style={{ width: '22px', height: '22px' }} src={asset('/img/coin.webp')} alt="" />
                +10 баллов за первую тему
              </span>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <Link
                  style={{
                    height: '54px',
                    padding: '0 16px',
                    borderRadius: '16px',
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
                  href="/fans/forum/thread"
                >
                  Открыть мою тему
                </Link>
                <Link
                  style={{
                    height: '54px',
                    borderRadius: '16px',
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
                    padding: '0 28px',
                  }}
                  href="/fans/forum"
                >
                  К форуму
                </Link>
              </div>
            </div>
          </div>
        </section>
        <div style={{ position: 'absolute', right: '32px', top: '790px', zIndex: '30' }} />
      </div>
    </>
  );
}
