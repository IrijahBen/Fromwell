import { requireAdmin } from '@/lib/auth';
import AdminTabs from '@/components/AdminTabs';
import TestimonialForm from '@/components/TestimonialForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin · Add testimonial' };

export default async function NewTestimonial({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { error } = await searchParams;
  return (
    <main className="adm-wrap adm-narrow">
      <AdminTabs current="testimonials" />
      <h1>Add a testimonial</h1>
      <TestimonialForm error={error} />
    </main>
  );
}
