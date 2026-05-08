import styles from './LogoBar.module.css';

const logos = [
  { name: 'Acme Corp', abbr: 'AC' },
  { name: 'Globex', abbr: 'GX' },
  { name: 'Initech', abbr: 'IN' },
  { name: 'Umbrella', abbr: 'UB' },
  { name: 'Hooli', abbr: 'HO' },
  { name: 'Pied Piper', abbr: 'PP' },
  { name: 'Vehement', abbr: 'VH' },
];

export default function LogoBar() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by industry leaders</p>
      <div className={styles.track}>
        {[...logos, ...logos].map((logo, i) => (
          <div key={`${logo.name}-${i}`} className={styles.logo}>
            <div className={styles.logoIcon}>{logo.abbr}</div>
            <span className={styles.logoName}>{logo.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
