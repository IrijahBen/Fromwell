/* eslint-disable @next/next/no-img-element */
import { BrandMark, BookCard, BuyButton, SiteFooter, SiteNav, StickyCta, type PublicBook } from './Marketing';

export type PublicTestimonial = { id: string; name: string; description: string; image: string };

type Props = {
  testimonials?: PublicTestimonial[];
  main: { title: string; price: string; selarUrl: string; coverSrc: string };
  previews: (string | null)[];
  others: PublicBook[];
};

const Icon = {
  exercise: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" /></svg>,
  routines: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5" /></svg>,
  calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M8 3v4M16 3v4M3.5 10h17" /></svg>,
  food: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8c-2-2-7-1-7 4 0 4 3 8 5 8 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-5-5-6-7-4ZM12 8c0-2 1-4 3-5" /></svg>,
  chart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></svg>,
};

const INSIDE = [
  { n: '01', icon: Icon.exercise, h: 'Exercise instructions', p: 'Clear guidance on how to perform each movement.' },
  { n: '02', icon: Icon.routines, h: 'Four workout routines', p: 'Structured sessions instead of random exercises.' },
  { n: '03', icon: Icon.calendar, h: '30-day schedule', p: 'Training and recovery days mapped out in advance.' },
  { n: '04', icon: Icon.food, h: 'Nigerian-food nutrition guide', p: 'Practical guidance and a 7-day meal plan using familiar foods.' },
  { n: '05', icon: Icon.chart, h: 'Progress trackers', p: 'A workout log and measurement sheet to track consistency.' },
];
const CARD_CLASS = ['dark-card', 'lime-card', 'light-card', 'dark-card', 'lime-card'];

const PREVIEW = [
  ['EXERCISE INSTRUCTIONS', 'Guidance for every movement.'],
  ['WORKOUT ROUTINES', 'Four organised routines.'],
  ['30-DAY CALENDAR', 'Your training and recovery plan.'],
  ['NIGERIAN FOOD GUIDE', 'Nutrition guidance and a 7-day meal plan.'],
  ['PROGRESS TRACKER', 'Record workouts and measurements.'],
];

const FAQS = [
  ['Do I need a gym or equipment?', 'No. The programme is designed for home workouts and needs only some space.'],
  ['Is it suitable for beginners?', 'Yes. The guide includes beginner-friendly instructions. Work within your ability, and seek professional advice first if you have an injury or health concern.'],
  ['How long is each workout?', 'Sessions are designed to take roughly 10–20 minutes.'],
  ['Will I get a six-pack in 30 days?', 'Results vary with starting fitness, consistency, nutrition and recovery. The guide provides structure; it does not guarantee a specific result.'],
  ['How do I get my copy?', 'This is a digital ebook. Complete checkout on Selar and it is delivered to your email.'],
];

export default function Home({ main, previews, others, testimonials = [] }: Props) {
  const { price, selarUrl: buy, coverSrc } = main;
  return (
    <main>
      <SiteNav home buyHref={buy} />

      {/* HERO */}
      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow">30-DAY HOME FITNESS GUIDE FOR MEN</div>
          <h1>Build stronger abs.<br /><em>Start at home.</em></h1>
          <p>A practical 30-day programme with clear routines, a workout schedule and nutrition guidance built around Nigerian meals. No gym. No equipment.</p>
          <ul className="ticks">
            {['Four structured workout routines', '30-day workout and recovery schedule', 'Nigerian-food guide with a 7-day meal plan', 'Progress trackers'].map((t) => (
              <li key={t}><i>✓</i>{t}</li>
            ))}
          </ul>
          <div className="hero-price">THE COMPLETE GUIDE FOR <strong>{price}</strong></div>
          <div className="hero-actions">
            <BuyButton href={buy}>GET YOUR COPY NOW</BuyButton>
            <a className="text-link" href="#features">See what&rsquo;s inside <span>↓</span></a>
          </div>
          <div className="trust-row"><p>Digital ebook • One-time payment • Home workouts</p></div>
        </div>
        <div className="cover-wrap">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="cover-frame"><img src={coverSrc} alt="30 Days to FormWell Abs ebook cover" width={1000} height={1000} fetchPriority="high" /></div>
          <div className="float-card float-meal"><i>✓</i><span><small>FORMAT</small><strong>Digital ebook</strong></span></div>
          <div className="float-card float-price"><strong>{price}</strong><span><small>ONE-TIME PAYMENT</small><b>Secure Selar checkout</b></span></div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Guide highlights"><div className="shell"><span>◆ FOUR ROUTINES</span><span>◆ 30-DAY SCHEDULE</span><span>◆ NIGERIAN-FOOD MEAL PLAN</span></div></section>

      {/* PROBLEM */}
      <section className="problem-section shell">
        <div className="section-heading">
          <div><span className="section-kicker">WHY HOME WORKOUTS FALL APART</span><h2>You don&rsquo;t need more workout videos.<br /><em>You need a plan.</em></h2></div>
          <div className="problem-copy">
            <p>Knowing which exercises to do, how to organise them and when to rest is the hard part. This guide puts the exercises, routines, schedule, food guidance and tracking in one place.</p>
            <p className="problem-callout">Less guesswork. More structure.</p>
          </div>
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section className="features-section shell" id="features">
        <div className="section-heading">
          <div><span className="section-kicker">WHAT&rsquo;S INSIDE</span><h2>Everything you need.<br /><em>In one guide.</em></h2></div>
          <p>One digital guide to work through at home, at your own pace.</p>
        </div>
        <div className="feature-grid five">
          {INSIDE.map((c, i) => (
            <article key={c.n} className={`feature-card ${CARD_CLASS[i]}`}>
              <span className="card-number">{c.n}</span>
              <div className="feature-icon">{c.icon}</div>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MEET THE GUIDE */}
      <section className="premium-section shell" id="guide">
        <div className="premium-card">
          <div className="premium-glow" />
          <div className="premium-copy">
            <span className="section-kicker light">MEET YOUR GUIDE</span>
            <h2>30 Days to<br /><em>FormWell Abs.</em></h2>
            <p>A home-workout programme for men who want a clear, consistent way to train their abs. Four routines, exercise instructions and a 30-day schedule, all in one place.</p>
            <div className="premium-pills"><span>✦ 4 routines</span><span>✦ 30-day schedule</span><span>✦ 7-day meal plan</span><span>✦ Trackers</span></div>
            <BuyButton href={buy}>GET THE GUIDE</BuyButton>
          </div>
          <div className="premium-phone"><div className="premium-screen cover-shot"><img src={coverSrc} alt="" width={1000} height={1000} loading="lazy" /></div></div>
        </div>
      </section>

      {/* PREVIEW */}
      <section className="results-section" id="preview">
        <div className="shell results-grid">
          <div className="results-copy">
            <span className="section-kicker light">EBOOK PREVIEW</span>
            <h2>Take a look inside.<br /><em>Before you buy.</em></h2>
            <p>A preview of the actual pages you&rsquo;ll use throughout the programme.</p>
          </div>
          <div className="preview-card">
            <small>INSIDE THE GUIDE</small>
            <h3>Pages you&rsquo;ll use every day</h3>
            <ul className="preview-list">
              {PREVIEW.map(([h, p], i) => (
                <li key={h}>
                  <div className="pv-thumb">{previews[i] ? <img src={previews[i] as string} alt={`${h} page from the ebook`} loading="lazy" /> : String(i + 1).padStart(2, '0')}</div>
                  <div><b>{h}</b><span>{p}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section shell" id="how-it-works">
        <div className="how-intro"><span className="section-kicker">HOW IT WORKS</span><h2>Four simple steps.<br />One clear plan.</h2></div>
        <div className="how-grid four">
          <article><span>01</span><h3>Get your copy</h3><p>Buy the guide for {price} through secure Selar checkout.</p></article>
          <article><span>02</span><h3>Learn the routines</h3><p>Read the exercise instructions and see how the four routines work.</p></article>
          <article><span>03</span><h3>Follow the schedule</h3><p>Use the 30-day calendar for workout and recovery days.</p></article>
          <article><span>04</span><h3>Track your progress</h3><p>Log workouts and measurements with the included trackers.</p></article>
        </div>
        <div className="how-action"><BuyButton href={buy}>GET STARTED FOR {price}</BuyButton></div>
      </section>

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="results-wall shell" id="results">
          <div className="section-heading">
            <div><span className="section-kicker">READER RESULTS</span><h2>People who followed<br /><em>the programme.</em></h2></div>
            <p>Results vary with consistency, nutrition, recovery and starting point.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <figure key={t.id} className="testimonial-card">
                <div className="testimonial-photo"><img src={`/uploads/${t.image}`} alt={`${t.name}, a reader of the guide`} loading="lazy" /></div>
                <figcaption>
                  <b>{t.name}</b>
                  <p>{t.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="how-action"><BuyButton href={buy}>START YOUR 30 DAYS</BuyButton></div>
        </section>
      )}

      {/* FAQ */}
      <section className="faq-section shell" id="faq">
        <div><span className="section-kicker">THE DETAILS</span><h2>Frequently asked<br /><em>questions.</em></h2></div>
        <div className="faq-list">
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0}><summary>{q}<span>+</span></summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="shell">
          <BrandMark />
          <h2>Stop guessing.<br />Start <em>following a plan.</em></h2>
          <p>Routines, schedule, nutrition and tracking in one practical guide.</p>
          <div className="prod">30 DAYS TO ROCK-SOLID ABS</div>
          <div className="big-price">{price}</div>
          <BuyButton dark href={buy}>GET YOUR COPY NOW</BuyButton>
          <p className="micro">Digital ebook • No gym or equipment required</p>
        </div>
      </section>

      {/* LIBRARY TEASER */}
      {others.length > 0 && (
        <section className="home-guides shell" aria-labelledby="home-books-heading">
          <span className="section-kicker">MORE FROM THE LIBRARY</span>
          <h2 id="home-books-heading">Your next read,<br /><em>one click away.</em></h2>
          <div className="book-cards">{others.map((b) => <BookCard key={b.id} book={b} />)}</div>
          <a className="text-link" href="/books">Browse all books <span>→</span></a>
        </section>
      )}

      <SiteFooter />
      <StickyCta price={price} href={buy} />
    </main>
  );
}