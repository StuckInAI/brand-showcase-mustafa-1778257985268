import { ArrowRight } from 'lucide-react';
import styles from './CtaBanner.module.css';

export default function CtaBanner() {
  const handleScroll = () => {
    const el = document.querySelector('#pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <span className={styles.eyebrow}>Get Started Today</span>
        <h2 className={styles.title}>
          Ready to ship 10× faster?
        </h2>
        <p className={styles.subtitle}>
          Join 50,000+ teams already building on Horizon.
          No credit card required.
        </p>
        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={handleScroll}>
            Start for free
            <ArrowRight size={18} />
          </button>
          <a href="mailto:hello@horizon.app" className={styles.secondaryBtn}>
            Talk to sales
          </a>
        </div>
      </div>
    </section>
  );
}
