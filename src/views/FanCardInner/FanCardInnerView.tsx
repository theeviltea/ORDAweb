'use client';

/* Сгенерировано из дизайн-макета ORDA (canvas). Разметка повторяет макет 1:1. */
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Icon } from '@/components/Icon';
import { useDC } from '@/lib/dc';
import { vals, tick } from './FanCardInner.vals';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function FanCardInnerView(props: { fan?: string; rel?: string }) {
  const self = useDC(props, tick);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const v: any = vals(self);
  return (
    <>
      <div
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '16px 12px 12px',
          borderRadius: '20px',
          background: '#FFFFFF',
          boxShadow: '0 2px 12px rgba(23, 42, 81, 0.06)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          textAlign: 'center',
          fontFamily: "'Roboto Condensed', sans-serif",
          color: '#172A51',
        }}
      >
        <Link
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            color: '#172A51',
            textDecoration: 'none',
            minWidth: '0',
            width: '100%',
          }}
          href="/fans/fan"
        >
          <span
            style={{
              position: 'relative',
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: v.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'SO Sporty', 'Oswald', sans-serif",
              fontSize: '27px',
              fontWeight: '600',
              color: v.fg,
            }}
          >
            {v.initial}
            {v.online && (
              <>
                <span
                  style={{
                    position: 'absolute',
                    right: '1px',
                    bottom: '1px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: '#1DB45A',
                    border: '3px solid #FFFFFF',
                    boxSizing: 'border-box',
                  }}
                  aria-label="в сети"
                />
              </>
            )}
          </span>
          <span style={{ maxWidth: '100%', fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {v.short}
          </span>
        </Link>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#5B6B8C' }}>
          <img style={{ width: '16px', height: '16px', objectFit: 'contain' }} src={asset('/img/coin.webp')} alt="" />
          <b style={{ color: '#172A51' }}>{v.pts}</b> · ур. {v.lvl}
        </span>
        <span style={{ fontSize: '12px', color: '#8E9BB5', minHeight: '16px' }}>{v.sub}</span>
        <div style={{ width: '100%', marginTop: '8px', display: 'flex', gap: '6px' }}>
          {v.isNone && (
            <>
              <button
                style={{
                  flex: '1',
                  height: '40px',
                  borderRadius: '12px',
                  border: '0',
                  background: '#0B7DB0',
                  color: '#FFFFFF',
                  fontFamily: 'inherit',
                  fontSize: '14px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  cursor: 'pointer',
                }}
                type="button"
                onClick={v.add}
              >
                <Icon name="user-round-plus" size={17} weight={2} color="#FFFFFF" />
                Добавить
              </button>
            </>
          )}
          {v.isSent && (
            <>
              <button
                style={{
                  flex: '1',
                  height: '40px',
                  borderRadius: '12px',
                  border: '1.5px solid #DCE3EE',
                  background: '#FFFFFF',
                  color: '#5B6B8C',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  cursor: 'pointer',
                }}
                type="button"
                onClick={v.cancel}
                aria-label="Заявка отправлена, отменить"
              >
                <Icon name="clock-01" size={16} weight={1.8} color="#5B6B8C" />
                Заявка отправлена
              </button>
            </>
          )}
          {v.isIncoming && (
            <>
              <button
                style={{
                  flex: '1',
                  height: '40px',
                  borderRadius: '12px',
                  border: '0',
                  background: '#0B7DB0',
                  color: '#FFFFFF',
                  fontFamily: 'inherit',
                  fontSize: '14px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  cursor: 'pointer',
                }}
                type="button"
                onClick={v.accept}
              >
                <Icon name="user-round-check" size={17} weight={2} color="#FFFFFF" />
                Принять
              </button>
              <button
                style={{
                  flexShrink: '0',
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  border: '0',
                  background: '#F2F6FA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                type="button"
                aria-label="Отклонить"
              >
                <Icon name="cancel-01" size={18} weight={2} color="#5B6B8C" />
              </button>
            </>
          )}
          {v.isFriend && (
            <>
              <Link
                style={{
                  flex: '1',
                  height: '40px',
                  borderRadius: '12px',
                  background: '#E7F5FB',
                  color: '#0B7DB0',
                  fontSize: '14px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  textDecoration: 'none',
                }}
                href="/messages"
              >
                <Icon name="message-01" size={17} weight={2} color="#0B7DB0" />
                Написать
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}
