'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import {
  clearFailures,
  createSession,
  destroySession,
  loginAllowed,
  passwordMatches,
  recordFailure,
  requireAdmin,
} from '@/lib/auth';
import { deleteCover, saveCover } from '@/lib/uploads';

export async function login(formData: FormData) {
  const { ip, ok } = await loginAllowed();
  if (!ok) redirect('/admin/login?error=locked');
  if (!passwordMatches(String(formData.get('password') ?? ''))) {
    recordFailure(ip);
    redirect('/admin/login?error=1');
  }
  clearFailures(ip);
  await createSession();
  redirect('/admin');
}

export async function logout() {
  await destroySession();
  redirect('/admin/login');
}

function validSelar(url: string) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function saveBook(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get('id') ?? '') || null;
  const back = id ? `/admin/${id}/edit` : '/admin/new';
  const fail = (msg: string) => redirect(`${back}?error=${encodeURIComponent(msg)}`);

  const title = String(formData.get('title') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  const price = String(formData.get('price') ?? '').trim() || '₦7,500';
  const selarUrl = String(formData.get('selarUrl') ?? '').trim();
  const published = formData.get('published') === 'on';
  const featured = formData.get('featured') === 'on';
  const file = formData.get('cover');

  if (!title) fail('Title is required.');
  if (!description) fail('Description is required.');
  if (!validSelar(selarUrl)) fail('Enter a valid https:// Selar link (e.g. https://selar.com/yourbook).');

  const existing = id ? await db.book.findUnique({ where: { id } }) : null;
  if (id && !existing) redirect('/admin');

  let cover = existing?.cover ?? null;
  if (file instanceof File && file.size > 0) {
    try {
      const saved = await saveCover(file);
      if (existing?.cover) await deleteCover(existing.cover);
      cover = saved;
    } catch (e) {
      fail(e instanceof Error ? e.message : 'Could not save cover.');
    }
  }

  await db.$transaction(async (tx) => {
    if (featured) await tx.book.updateMany({ where: id ? { id: { not: id } } : {}, data: { featured: false } });
    const data = { title, description, price, selarUrl, cover, published, featured };
    if (id) await tx.book.update({ where: { id }, data });
    else await tx.book.create({ data });
  });

  redirect('/admin?saved=1');
}

export async function deleteBook(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('id') ?? '');
  const book = await db.book.findUnique({ where: { id } });
  if (book) {
    await db.book.delete({ where: { id } });
    await deleteCover(book.cover);
  }
  redirect('/admin?deleted=1');
}

export async function toggleBook(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('id') ?? '');
  const field = String(formData.get('field') ?? '');
  const book = await db.book.findUnique({ where: { id } });
  if (!book || (field !== 'published' && field !== 'featured')) redirect('/admin');
  const next = !book[field];
  await db.$transaction(async (tx) => {
    if (field === 'featured' && next) await tx.book.updateMany({ where: { id: { not: id } }, data: { featured: false } });
    await tx.book.update({ where: { id }, data: { [field]: next } });
  });
  redirect('/admin');
}
