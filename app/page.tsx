import Home from '@/components/Home';
import { getHomeData } from '@/lib/books';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { main, previews, others, testimonials } = await getHomeData();
  return <Home main={main} previews={previews} others={others} testimonials={testimonials} />;
}
