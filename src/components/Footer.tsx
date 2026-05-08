import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press'],
  },
  {
    heading: 'Resources',
    links: ['Documentation', 'API Reference', 'Status', 'Community'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span className={styles.logoText}>Horizon</span>
            </a>
            <p className={styles.tagline}>
              The platform that helps your team ship faster,
              collaborate better, and scale without limits.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="GitHub" className={styles.social}>
                <Github size={18} />
              </a>
              <a href="#" aria-label="Twitter" className={styles.social}>
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="LinkedIn" className={styles.social}>
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className={styles.links}>
            {footerLinks.map((group) => (
              <div key={group.heading} className={styles.linkGroup}>
                <h4 className={styles.groupHeading}>{group.heading}</h4>
                <ul className={styles.groupList}>
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.footerLink}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Horizon Technologies, Inc. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Built with ❤️ for developers everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
