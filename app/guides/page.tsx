import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './guides.module.css';

export const metadata: Metadata = {
  title: 'Surrogacy Guides | Canadian Surrogacy Options',
  description:
    'PDF guides for intended parents and surrogates navigating Canadian surrogacy. Honest, detailed, written by Robyn Price after 30 years in the field.',
  alternates: {
    canonical: 'https://canadiansurrogacyoptions.com/guides',
  },
  openGraph: {
    title: 'Surrogacy Guides | Canadian Surrogacy Options',
    description:
      'From first question to matched and ready. Guides for every stage of the Canadian surrogacy journey.',
    url: 'https://canadiansurrogacyoptions.com/guides',
  },
};

const GUIDES = [
  {
    href: '/guides/surrogacy-for-partners',
    price: 'Free',
    badge: 'New',
    title: 'A Surrogacy Guide for Partners',
    description:
      'What screening, agreements, appointments and life at home can look like when your partner becomes a surrogate, plus the conversations worth having before you say yes together.',
    audience: 'For: Partners and surrogate households',
    featured: false,
  },
  {
    href: '/guides/canadian-surrogacy-roadmap',
    price: '$97',
    badge: 'Most comprehensive',
    title: 'The Canadian Surrogacy Roadmap',
    description:
      'Your complete step-by-step guide from first question to bringing baby home. 12 phases mapped, full budget tracker, legal deep-dive, and 4 fillable worksheets.',
    audience: 'For: Intended parents at any stage',
    featured: true,
  },
  {
    href: '/guides/is-surrogacy-right',
    price: '$27',
    badge: 'Start here',
    title: 'Is Surrogacy Right For Me?',
    description:
      'Honest costs, real timelines, and the legal landscape by province before you talk to anyone. Know if surrogacy is feasible for your situation.',
    audience: 'For: Explorers and comparison shoppers',
    featured: false,
  },
  {
    href: '/guides/ip-profile-template',
    price: '$47',
    badge: 'Matching prep',
    title: 'IP Profile Template Pack',
    description:
      'A 3-part framework surrogates actually respond to, plus annotated examples, photo guidance, and ready-to-use Word + PDF templates.',
    audience: 'For: Intended parents ready to match',
    featured: false,
  },
  {
    href: '/guides/surrogate-readiness',
    price: 'Free with code SURROGACY',
    badge: 'For surrogates',
    title: 'Surrogate Readiness Guide',
    description:
      'What surrogacy is really like at each stage, how to evaluate agencies, and the honest questions to sit with before you commit.',
    audience: 'For: Women considering surrogacy',
    featured: false,
  },
];

export default function GuidesPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Canadian Surrogacy Options</p>
          <h1 className={styles.title}>Guides for every stage of your journey</h1>
          <p className={styles.subtitle}>
            Written by Robyn Price after 30 years in Canadian surrogacy. No sales pitch, just the
            information you actually need to move forward with clarity.
          </p>
          <p className={styles.subtitle}>
            Start with one guide that fits your stage. No course, no membership, no waiting, just
            immediate access to the right information.
          </p>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.inner}>
          {GUIDES.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className={guide.featured ? `${styles.card} ${styles.cardFeatured}` : styles.card}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardBadge}>{guide.badge}</span>
                <span className={styles.cardPrice}>{guide.price}</span>
              </div>
              <h2 className={styles.cardTitle}>{guide.title}</h2>
              <p className={styles.cardDescription}>{guide.description}</p>
              <p className={styles.cardAudience}>{guide.audience}</p>
              <span className={styles.cardCta}>Get this guide -&gt;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.grid} aria-labelledby="more-journey-guides">
        <div className={styles.inner}>
          <h2 id="more-journey-guides">More journey guides</h2>
          <Link href="/programs#independent-checklist" className={styles.card}>
            <h3 className={styles.cardTitle}>Independent Journey Checklist</h3>
            <span className={styles.cardCta}>See the checklist -&gt;</span>
          </Link>
        </div>
      </section>

      <section id="professional-education" className={styles.grid} aria-labelledby="professional-education-heading">
        <div className={styles.inner}>
          <h2 id="professional-education-heading">Career &amp; agency education</h2>
          <Link href="/guides/from-surrogate-to-agency-team" className={styles.card}>
            <h3 className={styles.cardTitle}>From Surrogate to Agency Team</h3>
            <span className={styles.cardCta}>Explore the career guide -&gt;</span>
          </Link>
          <Link href="/guides/agency-launch-program" className={styles.card}>
            <h3 className={styles.cardTitle}>Agency Launch Program</h3>
            <span className={styles.cardCta}>Explore the program and waitlist -&gt;</span>
          </Link>
        </div>
      </section>

      <section className={styles.upsell}>
        <div className={styles.inner}>
          <p className={styles.upsellEyebrow}>Not sure where to start?</p>
          <h2 className={styles.upsellTitle}>Start with the $27 guide</h2>
          <p className={styles.upsellText}>
            If you are still figuring out whether surrogacy is realistic for your family, begin
            with the low-risk first step before moving up to the bigger guides.
          </p>
          <a href="/guides/is-surrogacy-right" className={styles.upsellCta}>
            See the Starter Guide -&gt;
          </a>
        </div>
      </section>
    </main>
  );
}
