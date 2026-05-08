import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Streamline AI',
    initials: 'SC',
    color: '#6366f1',
    quote:
      'Horizon cut our deployment time from 40 minutes to under 90 seconds. The team was shipping features the same day we onboarded.',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Lead Engineer',
    company: 'Velocity Labs',
    initials: 'MR',
    color: '#a78bfa',
    quote:
      'The real-time analytics alone are worth 10× the price. We finally understand what our users actually do inside the app.',
  },
  {
    name: 'Priya Kapoor',
    role: 'VP Engineering',
    company: 'NovaBuild',
    initials: 'PK',
    color: '#34d399',
    quote:
      'Security and compliance used to take weeks of setup. Horizon got us SOC 2 ready in a single afternoon. Remarkable.',
  },
  {
    name: 'James Whitfield',
    role: 'Founder',
    company: 'Orbit SaaS',
    initials: 'JW',
    color: '#fbbf24',
    quote:
      'I replaced three different tools with Horizon and my monthly dev-ops bill dropped by 60%. I wish I had found it sooner.',
  },
  {
    name: 'Aisha Okonkwo',
    role: 'Product Manager',
    company: 'Meridian',
    initials: 'AO',
    color: '#38bdf8',
    quote:
      'Non-engineers on our team can now trigger releases and monitor production. The UX is just that intuitive.',
  },
  {
    name: 'Tom Eriksen',
    role: 'Platform Architect',
    company: 'DeepRoot Systems',
    initials: 'TE',
    color: '#fb7185',
    quote:
      'Global edge deployments with zero configuration drift. Our p99 latency dropped from 800ms to under 60ms overnight.',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by engineering teams</h2>
          <p className={styles.subtitle}>
            Don't take our word for it. Here's what the people building with
            Horizon have to say.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <Quote size={20} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: `${t.color}20`, border: `2px solid ${t.color}50`, color: t.color }}
                >
                  {t.initials}
                </div>
                <div className={styles.authorInfo}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.roleCompany}>
                    {t.role} · {t.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
