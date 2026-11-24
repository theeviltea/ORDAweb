import type { Metadata } from 'next';
import { FanProfileView } from '@/views/FanProfile/FanProfileView';

export const metadata: Metadata = { title: 'Аружан Сейткали', description: 'Профиль болельщика ORDA.' };

export default function Page() {
  return <FanProfileView />;
}
