import type { Metadata } from 'next';
import { FriendsView } from '@/views/Friends/FriendsView';

export const metadata: Metadata = { title: 'Друзья', description: 'Друзья с трибуны: заявки, поиск болельщиков и рекомендации.' };

export default function Page() {
  return <FriendsView />;
}
