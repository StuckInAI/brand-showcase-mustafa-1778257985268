import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.grid} />

      <div className={styles.container}>
        <div className={styles.badge}>
          <Star size={12} className={styles.badgeStar} />
          <span>Trusted by 50,000+ teams worldwide</span>
        </div>

        <h1 className={styles.headline}>
          Build the future,
          <br />
          <span className={styles.gradientText}>ship 10× faster</span>
        </h1>

        <p className={styles.subheadline}>
          Horizon gives your team the platform to collaborate in real time,
          automate the boring parts, and scale to millions — without the headaches.
        </p>

        <div className={styles.actions}>
          <button
            className={styles.primaryBtn}
            onClick={() => handleScroll('#pricing')}
          >
            Start for free
            <ArrowRight size={18} />
          </button>
          <button className={styles.secondaryBtn}>
            <Play size={16} className={styles.playIcon} />
            Watch demo
          </button>
        </div>

        <div className={styles.stats}>
          {[
            { value: '50K+', label: 'Teams' },
            { value: '99.9%', label: 'Uptime' },
            { value: '10×', label: 'Faster' },
            { value: '$0', label: 'To start' },
          ].map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.heroCard}>
          <div className={styles.cardHeader}>
            <div className={styles.dots}>
              <span className={styles.dot} style={{ background: '#f87171' }} />
              <span className={styles.dot} style={{ background: '#fbbf24' }} />
              <span className={styles.dot} style={{ background: '#34d399' }} />
            </div>
            <span className={styles.cardTitle}>horizon-dashboard.app</span>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.sidebar}>
              {['Dashboard', 'Projects', 'Team', 'Analytics', 'Settings'].map((item, i) => (
                <div key={item} className={`${styles.sidebarItem} ${i === 0 ? styles.active : ''}`}>
                  <div className={styles.sidebarDot} />
                  {item}
                </div>
              ))}
            </div>
            <div className={styles.mainArea}>
              <div className={styles.chartBar} style={{ '--h': '60%' } as React.CSSProperties} />
              <div className={styles.chartBar} style={{ '--h': '80%' } as React.CSSProperties} />
              <div className={styles.chartBar} style={{ '--h': '45%' } as React.CSSProperties} />
              <div className={styles.chartBar} style={{ '--h': '90%' } as React.CSSProperties} />
              <div className={styles.chartBar} style={{ '--h': '70%' } as React.CSSProperties} />
              <div className={styles.chartBar} style={{ '--h': '55%' } as React.CSSProperties} />
              <div className={styles.chartBar} style={{ '--h': '85%' } as React.CSSProperties} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
