import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth';
import { login } from '../actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin login', robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAdmin()) redirect('/admin');
  const { error } = await searchParams;
  return (
    <main className="adm-login">
      <form action={login} className="adm-card">
        <h1>Admin</h1>
        <p className="adm-muted">Sign in to manage your books.</p>
        {error === 'locked' ? (
          <p className="adm-error" role="alert">Too many attempts. Try again in 15 minutes.</p>
        ) : error ? (
          <p className="adm-error" role="alert">Wrong password.</p>
        ) : null}
        <label>
          Password
          <input type="password" name="password" required autoFocus autoComplete="current-password" />
        </label>
        <button className="btn" type="submit">Sign in</button>
      </form>
    </main>
  );
}
