import type { Metadata } from 'next';
import { ForumThreadView } from '@/views/ForumThread/ForumThreadView';

export const metadata: Metadata = { title: 'Кто был лучшим на поле против «Кайрата»?', description: 'Обсуждение на форуме болельщиков ORDA.' };

export default function Page() {
  return <ForumThreadView />;
}
