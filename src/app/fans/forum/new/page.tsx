import type { Metadata } from 'next';
import { ForumNewView } from '@/views/ForumNew/ForumNewView';

export const metadata: Metadata = { title: 'Новая тема', description: 'Создайте тему на форуме болельщиков.' };

export default function Page() {
  return <ForumNewView />;
}
