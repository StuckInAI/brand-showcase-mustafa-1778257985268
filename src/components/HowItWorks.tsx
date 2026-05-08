import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    title: 'Connect your repo',
    description:
      'Link your GitHub, GitLab, or Bitbucket repository in one click. We auto-detect your framework and set sensible defaults.',
  },
  {
    number: '02',
    title: 'Configure your pipeline',
    description:
      'Pick from 100+ integrations or write your own. Staging environments spin up automatically for every pull request.',
  },
  {
    number: '03',
    title: 'Ship & monitor',
    description:
      'Push to main and watch your changes go live in seconds. Real-time logs, error tracking, and alerts keep you informed.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>How It Works</span>
          <h2 className={styles.title}>Up and running in minutes</h2>
          <p className={styles.subtitle}>
            No DevOps PhD required. Our guided setup gets your first deployment
            live before your coffee gets cold.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.numberBadge}>{step.number}</div>
                {i < steps.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
