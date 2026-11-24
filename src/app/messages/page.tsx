import type { Metadata } from 'next';
import { MessagesView } from '@/views/Messages/MessagesView';

export const metadata: Metadata = { title: 'Сообщения', description: 'Личные сообщения с друзьями.' };

export default function Page() {
  return <MessagesView />;
}
