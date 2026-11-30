import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { FILE_RE, MIME, uploadDir } from '@/lib/uploads';

export const dynamic = 'force-dynamic';

// Serves covers saved on disk. Files uploaded after the server starts are not
// picked up from /public in production, so we stream them from here instead.
export async function GET(_req: Request, ctx: { params: Promise<{ file: string }> }) {
  const { file } = await ctx.params;
  if (!FILE_RE.test(file)) return new Response('Not found', { status: 404 });
  try {
    const buf = await readFile(path.join(uploadDir(), file));
    const ext = file.split('.').pop() as string;
    return new Response(buf as unknown as BodyInit, {
      headers: { 'Content-Type': MIME[ext], 'Cache-Control': 'public, max-age=31536000, immutable' },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
