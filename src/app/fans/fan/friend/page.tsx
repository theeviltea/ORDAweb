import type { Metadata } from 'next';
import { FanProfileFriendView } from '@/views/FanProfileFriend/FanProfileFriendView';

export const metadata: Metadata = { title: 'Аружан Сейткали', description: 'Профиль друга ORDA.' };

export default function Page() {
  return <FanProfileFriendView />;
}
