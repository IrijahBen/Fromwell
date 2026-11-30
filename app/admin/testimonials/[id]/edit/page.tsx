import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import AdminTabs from '@/components/AdminTabs';
import TestimonialForm from '@/components/TestimonialForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin · Edit testimonial' };

export default async function EditTestimonial({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const item = await db.testimonial.findUnique({ where: { id } });
  if (!item) notFound();
  return (
    <main className="adm-wrap adm-narrow">
      <AdminTabs current="testimonials" />
      <h1>Edit testimonial</h1>
      <TestimonialForm item={item} error={error} />
    </main>
  );
}
