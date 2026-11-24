import type { Metadata } from 'next';
import { ForumView } from '@/views/Forum/ForumView';

export const metadata: Metadata = { title: 'Форум', description: 'Форум болельщиков ORDA: матчи, трансферы, выезды и фан-культура.' };

export default function Page() {
  return <ForumView />;
}
