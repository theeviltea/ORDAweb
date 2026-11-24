import type { Metadata } from 'next';
import { FanProfileIncomingView } from '@/views/FanProfileIncoming/FanProfileIncomingView';

export const metadata: Metadata = { title: 'Аружан Сейткали', description: 'Профиль болельщика ORDA: заявка в друзья.' };

export default function Page() {
  return <FanProfileIncomingView />;
}
