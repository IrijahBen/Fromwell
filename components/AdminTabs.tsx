export default function AdminTabs({ current }: { current: 'books' | 'testimonials' }) {
  return (
    <nav className="adm-tabs" aria-label="Admin sections">
      <a href="/admin" className={current === 'books' ? 'on' : ''}>Books</a>
      <a href="/admin/testimonials" className={current === 'testimonials' ? 'on' : ''}>Testimonials</a>
    </nav>
  );
}
