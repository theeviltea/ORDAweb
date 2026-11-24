'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { Star } from '@/components/Star';
import { useDC } from '@/lib/dc';
import { vals, tick } from './ForumNew.vals';
import './ForumNew.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ForumNewView(props: {}) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '1730px',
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
            <div style={{ maxWidth: '820px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '22px' }}>
              <span style={{ fontSize: '15px', fontWeight: '700' }}>Раздел</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  style={{
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '22px',
                    border: '1.5px solid #DCE3EE',
                    background: '#FFFFFF',
                    color: '#172A51',
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  type="button"
                  aria-pressed="false"
                >
                  <Icon name="football" size={18} weight={1.8} color="#0B7DB0" />
                  Матчи
                </button>
                <button
                  style={{
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '22px',
                    border: '1.5px solid #DCE3EE',
                    background: '#FFFFFF',
                    color: '#172A51',
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  type="button"
                  aria-pressed="false"
                >
                  <Icon name="arrow-data-transfer-horizontal" size={18} weight={1.8} color="#9A6200" />
                  Трансферы и состав
                </button>
                <button
                  style={{
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '22px',
                    border: '1.5px solid #DCE3EE',
                    background: '#FFFFFF',
                    color: '#172A51',
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  type="button"
                  aria-pressed="false"
                >
                  <Icon name="location-01" size={18} weight={1.8} color="#14804A" />
                  Стадион и выезды
                </button>
                <button
                  style={{
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '22px',
                    border: '0',
                    background: '#172A51',
                    color: '#FFFFFF',
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  type="button"
                  aria-pressed="true"
                >
                  <Icon name="fire" size={18} weight={1.8} color="#FFFFFF" />
                  Фан-культура
                </button>
                <button
                  style={{
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '22px',
                    border: '1.5px solid #DCE3EE',
                    background: '#FFFFFF',
                    color: '#172A51',
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  type="button"
                  aria-pressed="false"
                >
                  <Icon name="t-shirt" size={18} weight={1.8} color="#172A51" />
                  Форма и мерч
                </button>
                <button
                  style={{
                    height: '44px',
                    padding: '0 16px',
                    borderRadius: '22px',
                    border: '1.5px solid #DCE3EE',
                    background: '#FFFFFF',
                    color: '#172A51',
                    fontFamily: 'inherit',
                    fontSize: '15px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  type="button"
                  aria-pressed="false"
                >
                  <Icon name="bubble-chat" size={18} weight={1.8} color="#5B6B8C" />
                  Оффтоп
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '15px', fontWeight: '700' }}>Заголовок</span>
                <div
                  style={{
                    minHeight: '56px',
                    boxSizing: 'border-box',
                    padding: '16px 18px',
                    borderRadius: '16px',
                    border: '1.5px solid #DCE3EE',
                    fontSize: '17px',
                    lineHeight: '1.45',
                  }}
                >
                  Собираем баннер на чемпионский парад — нужны руки
                </div>
                <span style={{ alignSelf: 'flex-end', fontSize: '13px', color: '#8E9BB5' }}>51 / 120</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '15px', fontWeight: '700' }}>Текст</span>
                <div
                  style={{
                    minHeight: '170px',
                    boxSizing: 'border-box',
                    padding: '16px 18px',
                    borderRadius: '16px',
                    border: '1.5px solid #DCE3EE',
                    fontSize: '17px',
                    lineHeight: '1.45',
                  }}
                >
                  Ткань и краска есть, нужны 10 человек в субботу с 12:00 у входа «Юг». Рисуем звезду ORDA на 12 метров. Кто с нами — пишите в ответах!
                </div>
                <span style={{ alignSelf: 'flex-end', fontSize: '13px', color: '#8E9BB5' }}>152 / 3000</span>
              </div>
              <span style={{ fontSize: '15px', fontWeight: '700' }}>
                Фото <span style={{ fontWeight: '400', color: '#8E9BB5' }}>· до 5 штук</span>
              </span>
              <div style={{ display: 'flex', gap: '12px' }}>
                <span style={{ width: '120px', height: '120px', borderRadius: '18px', overflow: 'hidden' }}>
                  <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={asset('/img/news-huddle.webp')} alt="" />
                </span>
                <span
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '18px',
                    border: '1.5px dashed #B8C6DA',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    color: '#0B7DB0',
                    fontSize: '14px',
                    fontWeight: '700',
                  }}
                >
                  <Icon name="image-01" size={24} weight={1.8} color="#0B7DB0" />
                  Добавить
                </span>
              </div>
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: '16px',
                  background: '#E7F5FB',
                  display: 'flex',
                  gap: '10px',
                  fontSize: '14px',
                  lineHeight: '1.45',
                  color: '#33415F',
                }}
              >
                <Icon name="information-circle" size={20} weight={1.8} color="#129ED9" />
                Тему проверит модератор — обычно до 15 минут. Без оскорблений, ставок и рекламы.
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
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
                  href="/fans/forum"
                >
                  Отмена
                </Link>
                <button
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
                  type="button"
                >
                  <Icon name="sent" size={20} weight={1.9} color="#FFFFFF" />
                  Опубликовать
                </button>
              </div>
            </div>
          </div>
        </section>
        <div style={{ position: 'absolute', right: '32px', top: '790px', zIndex: '30' }} />
      </div>
    </>
  );
}
