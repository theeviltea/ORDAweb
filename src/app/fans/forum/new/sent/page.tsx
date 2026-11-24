import type { Metadata } from 'next';
import { ForumNewSentView } from '@/views/ForumNewSent/ForumNewSentView';

export const metadata: Metadata = { title: 'Тема на проверке', description: 'Тема отправлена модератору.' };

export default function Page() {
  return <ForumNewSentView />;
}
