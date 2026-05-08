import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './Faq.module.css';

const faqs = [
  {
    q: 'Do I need a credit card to start?',
    a: 'Nope. Our Starter plan is completely free forever. No credit card required until you decide to upgrade.',
  },
  {
    q: 'Can I migrate from my existing deployment platform?',
    a: 'Yes. We have one-click migration tools for Vercel, Netlify, Heroku, and AWS. Your data and settings are imported automatically.',
  },
  {
    q: 'How does the 14-day trial work?',
    a: "Start your Pro trial with full access to every feature. At day 14, choose to continue or drop back to Starter \u2014 no charge if you don't upgrade.",
  },
  {
    q: 'Is my data secure?',
    a: 'Absolutely. We are SOC 2 Type II certified, all data is encrypted at rest (AES-256) and in transit (TLS 1.3). You can also bring your own encryption keys.',
  },
  {
    q: 'What frameworks do you support?',
    a: 'React, Vue, Svelte, Next.js, Nuxt, SvelteKit, Remix, Astro, and more. We also support any backend built on Node.js, Python, Go, or Ruby.',
  },
  {
    q: 'Do you offer on-premise deployments?',
    a: 'Enterprise customers can opt for a fully on-premise or private-cloud deployment. Contact our sales team to discuss your requirements.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>
            {"Can't find what you're looking for? Reach us at "}
            <a href="mailto:hello@horizon.app" className={styles.link}>
              hello@horizon.app
            </a>
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={clsx(styles.item, open === i && styles.itemOpen)}
            >
              <button
                className={styles.question}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={clsx(styles.chevron, open === i && styles.chevronOpen)}
                />
              </button>
              {open === i && (
                <div className={styles.answer}>
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
