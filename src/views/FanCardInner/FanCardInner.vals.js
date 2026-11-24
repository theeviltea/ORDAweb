/* eslint-disable */
// Логика экрана, перенесённая из дизайн-макета (canvas). self = { state, setState, props }.
export const tick = false;

export function vals(self) {
  const F = {
    aru: { short: 'Аружан С.', name: 'Аружан Сейткали', lvl: 18, pts: '1 940', sector: 'Фан-сектор «Юг»', mutual: 3 },
    erl: { short: 'Ерлан Т.', name: 'Ерлан Тулегенов', lvl: 24, pts: '3 120', sector: 'Сектор B', mutual: 5 },
    dan: { short: 'Данияр К.', name: 'Данияр Касымов', lvl: 9, pts: '640', sector: 'Выездной сектор', mutual: 1 },
    mad: { short: 'Мадина Ж.', name: 'Мадина Жумабаева', lvl: 15, pts: '1 420', sector: 'Сектор A', mutual: 2 },
    tim: { short: 'Тимур А.', name: 'Тимур Абдрахманов', lvl: 31, pts: '5 870', sector: 'Фан-сектор «Юг»', mutual: 7 },
    ali: { short: 'Алихан Б.', name: 'Алихан Бекетов', lvl: 12, pts: '980', sector: 'Сектор C', mutual: 0 },
    sab: { short: 'Сабина Е.', name: 'Сабина Ергали', lvl: 21, pts: '2 310', sector: 'Фан-сектор «Юг»', mutual: 4 },
    erb: { short: 'Ерлан Б.', name: 'Ерлан Бакытжанов', lvl: 5, pts: '220', sector: 'Сектор A', mutual: 0 },
    nur: { short: 'Нурсултан О.', name: 'Нурсултан Оспанов', lvl: 7, pts: '410', sector: 'Сектор D', mutual: 1 },
  };
  const C = {
    aru: ['#FDE6E7', '#B0263A', 'А', true],
    erl: ['#E7F5FB', '#0B7DB0', 'Е', false],
    dan: ['#172A51', '#FFFFFF', 'Д', false],
    mad: ['#FFF1D6', '#9A6200', 'М', false],
    tim: ['#E3F6EC', '#14804A', 'Т', true],
    ali: ['#DCEEF8', '#172A51', 'А', false],
    sab: ['#EEF3F8', '#5B6B8C', 'С', false],
    erb: ['#FFF1D6', '#9A6200', 'Е', false],
    nur: ['#129ED9', '#FFFFFF', 'Н', false],
  };
  const p = self.props;
  const st = self.state || {};
  const id = p.fan ?? 'ali';
  const f = F[id] || F.ali;
  const c = C[id] || C.ali;
  const rel = st.rel ?? p.rel ?? 'none';
  return {
    short: f.short,
    pts: f.pts,
    lvl: f.lvl,
    bg: c[0],
    fg: c[1],
    initial: c[2],
    online: !!c[3],
    sub: rel === 'friend' ? 'В друзьях' : f.mutual ? f.mutual + ' общ. ' + (f.mutual === 1 ? 'друг' : 'друга') : f.sector,
    isNone: rel === 'none',
    isSent: rel === 'sent',
    isIncoming: rel === 'incoming',
    isFriend: rel === 'friend',
    add: () => self.setState({ rel: 'sent' }),
    cancel: () => self.setState({ rel: 'none' }),
    accept: () => self.setState({ rel: 'friend' }),
  };
}
