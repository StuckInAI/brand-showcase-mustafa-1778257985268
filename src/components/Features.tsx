import { Zap, Shield, BarChart2, Users, Globe, Lock } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    icon: Zap,
    title: 'Blazing Fast',
    description:
      'Ship code in seconds with our AI-powered CI/CD pipeline. Zero-config deployments that just work.',
    color: '#fbbf24',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC 2 Type II certified. End-to-end encryption, SSO, audit logs, and custom data residency.',
    color: '#34d399',
  },
  {
    icon: BarChart2,
    title: 'Real-time Analytics',
    description:
      'Understand your users with dashboards that update in real time. No BI tool required.',
    color: '#6366f1',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description:
      'Built for teams of any size. Roles, permissions, live cursors, and shared workspaces.',
    color: '#a78bfa',
  },
  {
    icon: Globe,
    title: 'Global Edge Network',
    description:
      'Deploy to 35+ regions instantly. Your users get sub-50ms latency anywhere on the planet.',
    color: '#38bdf8',
  },
  {
    icon: Lock,
    title: 'Access Controls',
    description:
      'Fine-grained RBAC, attribute-based policies, and zero-trust architecture out of the box.',
    color: '#fb7185',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.title}>Everything you need to scale</h2>
          <p className={styles.subtitle}>
            A complete platform that handles infrastructure, security, and
            collaboration so you can focus on building.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className={styles.card}>
                <div
                  className={styles.iconWrap}
                  style={{ background: `${feature.color}18`, border: `1px solid ${feature.color}30` }}
                >
                  <Icon size={22} style={{ color: feature.color }} />
                </div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDesc}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
