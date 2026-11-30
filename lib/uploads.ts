import { mkdir, writeFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export const MAX_COVER_BYTES = 5 * 1024 * 1024;
export const FILE_RE = /^[a-f0-9-]{36}\.(png|jpg|webp)$/;

export const MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
};

export function uploadDir() {
  return path.resolve(process.env.UPLOAD_DIR || './uploads');
}

/** Detect the real image type from the file's first bytes (never trust the browser's mime type). */
function sniff(buf: Buffer): 'png' | 'jpg' | 'webp' | null {
  if (buf.length > 12 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.length > 12 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP') return 'webp';
  return null;
}

export async function saveImage(file: File): Promise<string> {
  if (file.size > MAX_COVER_BYTES) throw new Error('Image must be 5 MB or smaller.');
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniff(buf);
  if (!ext) throw new Error('Image must be a PNG, JPG or WEBP file.');
  const dir = uploadDir();
  await mkdir(dir, { recursive: true });
  const name = `${randomUUID()}.${ext}`;
  await writeFile(path.join(dir, name), buf);
  return name;
}

export async function deleteImage(name?: string | null) {
  if (!name || !FILE_RE.test(name)) return;
  try {
    await unlink(path.join(uploadDir(), name));
  } catch {
    /* already gone */
  }
}

export function coverUrl(name?: string | null) {
  return name ? `/uploads/${name}` : null;
}

// Back-compat names used by the books admin.
export const saveCover = saveImage;
export const deleteCover = deleteImage;
