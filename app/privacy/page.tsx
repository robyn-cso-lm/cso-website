import type { Metadata } from 'next';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Canadian Surrogacy Options collects, uses, shares, and protects personal information, including sensitive health and family information, and how to make a privacy request.',
  alternates: { canonical: 'https://canadiansurrogacyoptions.com/privacy' },
};

const LAST_UPDATED = 'December 2, 2026';

const SECTIONS = [
  { id: 'who-we-are', label: 'Who we are' },
  { id: 'what-we-collect', label: 'Information we collect' },
  { id: 'how-we-use', label: 'How we use it' },
  { id: 'consent', label: 'Consent' },
  { id: 'sensitive', label: 'Health and family information' },
  { id: 'sharing', label: 'When we share it' },
  { id: 'providers', label: 'Service providers' },
  { id: 'outside-canada', label: 'Storage outside Canada' },
  { id: 'cookies', label: 'Cookies, analytics and ads' },
  { id: 'messages', label: 'Emails and texts' },
  { id: 'safeguards', label: 'Safeguards' },
  { id: 'retention', label: 'Retention' },
  { id: 'your-rights', label: 'Your rights' },
  { id: 'breaches', label: 'Privacy breaches' },
  { id: 'children', label: 'Children' },
  { id: 'changes', label: 'Changes to this policy' },
  { id: 'contact', label: 'Contact our Privacy Officer' },
];

export default function PrivacyPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Your information matters</p>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.updated}>Last updated {LAST_UPDATED}</p>
        </div>
      </section>

      <main className={styles.content}>
        <div className={styles.summary}>
          <h2>The short version</h2>
          <ul>
            <li>We collect what you choose to share with us so we can answer you, support your journey, and keep good records.</li>
            <li>Surrogacy involves deeply personal health and family details. We treat that information as sensitive and share it only with your permission or when the law requires it.</li>
            <li>We never sell your personal information.</li>
            <li>Some of the tools we use store data outside Canada, mainly in the United States. We tell you which ones below.</li>
            <li>You can ask to see, correct, or delete your information, or unsubscribe, at any time. Our Privacy Officer will respond within 30 days.</li>
          </ul>
        </div>

        <nav className={styles.toc} aria-label="On this page">
          <p className={styles.tocTitle}>On this page</p>
          <ol>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <h2 id="who-we-are">1. Who we are</h2>
        <p>
          This policy is provided by Canadian Surrogacy Options Inc. (&quot;CSO&quot;, &quot;we&quot;, &quot;us&quot;),
          an Ontario surrogacy agency serving intended parents, surrogates, and families since 1992. It applies to
          personal information we collect through canadiansurrogacyoptions.com, our client portal at
          portal.canadiansurrogacyoptions.com, our advertising and social media, and our phone, email, text, and
          in-person conversations.
        </p>
        <p>
          We work alongside our related programs: CSO Surrogates (becomeasurrogate.ca), CAMICA (camica.ca, for
          families in the United States), and Little Miracles (little-miracles.ca, egg donation). When your inquiry
          is a better fit for one of those programs, we may pass it along to them so they can help you, and the
          same privacy commitments apply.
        </p>

        <h2 id="what-we-collect">2. Information we collect</h2>
        <p><strong>Information you give us</strong></p>
        <ul>
          <li>Contact details: name, email, phone number, mailing address, province or state, and country.</li>
          <li>Inquiry details from our contact forms, eligibility quiz, cost quiz, guide downloads, concierge inquiry form, consultations, emails, texts, calls, and social media messages.</li>
          <li>Application and program information, which may include age, relationship status, family and pregnancy history, fertility treatment, medical history, lifestyle (for example smoking), health card status, and other details you choose to share.</li>
          <li>Profile information you provide for matching, such as photos, a personal letter, and information about your family or values.</li>
          <li>Documents you upload or sign through our portal, such as agreements, medical records, receipts, and expense claims.</li>
          <li>Payment and billing information. Card payments are processed by Stripe. We see the payment amount, date, and the last four digits of the card, but we do not store full card numbers.</li>
          <li>Questions you type into the &quot;Ask anything&quot; tool in our Knowledge Centre.</li>
        </ul>
        <p><strong>Information collected automatically</strong></p>
        <ul>
          <li>Device and usage information such as IP address, browser type, pages visited, time on page, and the link or ad that brought you to us.</li>
          <li>Cookie and pixel data used for analytics, spam protection, and advertising measurement (see section 9).</li>
        </ul>
        <p><strong>Information from others</strong></p>
        <ul>
          <li>Facebook and Instagram lead forms: Meta shares the answers you submitted plus the Page, campaign, ad, and form you used.</li>
          <li>Fertility clinics, lawyers, counsellors, insurers, or your intended parents or surrogate, when you have authorized them to share information with us as part of your journey.</li>
          <li>A partner or family member who contacts us on your behalf.</li>
        </ul>

        <h2 id="how-we-use">3. How we use your information</h2>
        <ul>
          <li>To answer your questions, send the guides or estimates you asked for, and book consultations.</li>
          <li>To assess eligibility and fit for our programs.</li>
          <li>To match intended parents and surrogates, and to coordinate your journey with clinics, lawyers, and other professionals.</li>
          <li>To run the client portal, including timelines, documents, e-signatures, expense claims, invoices, and trust or escrow records.</li>
          <li>To process payments and reimbursements and keep accounting records.</li>
          <li>To send updates, resources, and offers you have agreed to receive.</li>
          <li>To understand how our website and ads perform so we can improve them and reach people who may need us.</li>
          <li>To prevent spam, fraud, and duplicate contact, and to keep our systems secure.</li>
          <li>To meet our legal, regulatory, tax, and professional obligations, and to establish or defend legal claims.</li>
        </ul>
        <p>We do not use your name, photo, or presumed gender to guess what you want. We go by what you tell us.</p>

        <h2 id="consent">4. Consent</h2>
        <p>
          We collect, use, and share personal information with your consent, except where the law allows or
          requires otherwise. When you submit a form, book a call, or join a program, you consent to the uses that
          are reasonable for that purpose. We ask for express consent before collecting sensitive health
          information, before sharing your profile with a potential match, and before adding you to marketing
          emails or texts.
        </p>
        <p>
          You can withdraw consent at any time, subject to legal or contractual limits. If you do, we will explain
          what that means for your services. For example, we cannot continue matching without sharing a profile.
        </p>

        <h2 id="sensitive">5. Health and family information</h2>
        <p>
          Surrogacy and fertility journeys involve some of the most personal information there is. We treat
          medical, reproductive, genetic, and family information as sensitive, and we hold it to a higher standard:
        </p>
        <ul>
          <li>Only team members who need it to support your journey can see it.</li>
          <li>We share your profile with a potential match only with your permission. Identifying details such as your last name, address, and contact information are shared only when both sides agree to move forward.</li>
          <li>Profiles in our public &quot;Waiting Families&quot; gallery are published only with your permission and with identifying details removed or limited. You can ask us to take a profile down at any time.</li>
          <li>We never use health information for advertising, and we do not send it to advertising platforms.</li>
        </ul>
        <p>
          Please do not type health details into the Knowledge Centre &quot;Ask anything&quot; box or public social
          media comments. Use a private message, email, or a consultation instead.
        </p>

        <h2 id="sharing">6. When we share information</h2>
        <p><strong>We do not sell or rent personal information.</strong> We share it only:</p>
        <ul>
          <li>With CSO team members and contractors who need it to do their work, under confidentiality obligations.</li>
          <li>With our related programs (CSO Surrogates, CAMICA, Little Miracles) when your inquiry belongs with them.</li>
          <li>With journey participants and professionals you authorize, such as your match, fertility clinic, independent legal counsel, counsellors, and insurers.</li>
          <li>With the service providers listed in section 7, who process it on our behalf.</li>
          <li>When required or permitted by law, such as a court order, a regulator&apos;s request, or to protect someone&apos;s safety.</li>
          <li>As part of a business transaction such as a merger or sale, under an agreement that protects the information.</li>
        </ul>

        <h2 id="providers">7. Service providers we use</h2>
        <p>
          We use trusted service providers to run our business. They may only use your information to provide
          services to us, and they must protect it. Our main providers are:
        </p>
        <ul>
          <li><strong>Microsoft 365</strong>: email, documents, and calendars.</li>
          <li><strong>Netlify</strong>: website hosting.</li>
          <li><strong>Neon and Railway</strong>: secure databases and servers for our website and client portal.</li>
          <li><strong>Mailchimp (Intuit)</strong>: email newsletters and guide delivery.</li>
          <li><strong>Stripe</strong>: card payment processing.</li>
          <li><strong>Calendly</strong>: consultation booking.</li>
          <li><strong>Twilio and OpenPhone</strong>: phone calls and text messages.</li>
          <li><strong>Google</strong>: Google Analytics, Google Ads measurement, and reCAPTCHA spam protection.</li>
          <li><strong>Meta</strong>: Facebook and Instagram lead forms, the Meta Pixel, and the Conversions API for ad measurement.</li>
          <li><strong>AI service providers</strong>: to generate answers in the Knowledge Centre &quot;Ask anything&quot; tool, and to help our team draft and organize work. We do not allow these providers to train their models on client information.</li>
        </ul>

        <h2 id="outside-canada">8. Storage and processing outside Canada</h2>
        <p>
          Several of the providers above store or process information in the United States or other countries.
          While it is outside Canada, your information is subject to the laws of that country and may be accessible
          to its courts, law enforcement, and national security authorities. We choose providers with strong
          security practices and use contracts to require them to protect personal information. If you live in
          Quebec, we assess the privacy impact before information is communicated outside the province, as Quebec
          law requires.
        </p>

        <h2 id="cookies">9. Cookies, analytics and advertising</h2>
        <p>Our website uses cookies, pixels, and similar technologies:</p>
        <ul>
          <li><strong>Essential</strong>: to keep you signed in to the portal, remember choices, and protect forms from spam (Google reCAPTCHA).</li>
          <li><strong>Analytics</strong>: Google Analytics helps us understand which pages are useful and how visitors find us.</li>
          <li><strong>Advertising measurement</strong>: the Meta Pixel, Meta Conversions API, and Google Ads tags tell us when someone who saw our ad later visits a page, downloads a guide, or makes a purchase. When we send these events, contact details are hashed (scrambled) before they leave our systems. We do not send health or program details.</li>
        </ul>
        <p>You can limit cookies at any time:</p>
        <ul>
          <li>Block or delete cookies in your browser settings. Some features, like the portal, may not work without essential cookies.</li>
          <li>Opt out of Google Analytics with the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>.</li>
          <li>Manage ad personalization in your <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google ad settings</a> and <a href="https://accountscenter.facebook.com/ad_preferences" target="_blank" rel="noopener noreferrer">Meta ad preferences</a>.</li>
          <li>Use the <a href="https://youradchoices.ca/" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance of Canada (YourAdChoices)</a> opt-out tools.</li>
        </ul>
        <p>Use of reCAPTCHA is subject to the Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>.</p>

        <h2 id="messages">10. Emails and text messages</h2>
        <p>
          We follow Canada&apos;s Anti-Spam Legislation (CASL). We send marketing emails and texts only with your
          consent or where the law allows, such as after you inquire about our services. Every marketing email has
          an unsubscribe link, and you can reply STOP to any text. Unsubscribing will not stop messages we need to
          send about an active journey, invoice, or legal matter.
        </p>

        <h2 id="safeguards">11. How we protect your information</h2>
        <ul>
          <li>Encrypted connections (HTTPS) across our website and portal.</li>
          <li>Passwordless, role-based sign-in for the portal, so intended parents, surrogates, and staff see only what applies to them.</li>
          <li>Access limited to team members who need it, with confidentiality obligations.</li>
          <li>Reputable cloud providers with physical, technical, and administrative security controls.</li>
        </ul>
        <p>
          No system is perfectly secure, so we cannot guarantee absolute security. Please keep your email account
          secure, since portal sign-in links are sent there.
        </p>

        <h2 id="retention">12. How long we keep information</h2>
        <p>
          We keep personal information only as long as we need it for the purposes in this policy, or as long as
          the law requires. In general:
        </p>
        <ul>
          <li><strong>Inquiries that do not become clients</strong>: kept while we are in touch, and usually deleted or anonymized within about three years of our last contact.</li>
          <li><strong>Client and journey records</strong>: kept for the length of your journey and afterward for as long as needed for legal, tax, and professional obligations. Because surrogacy and donor conception can matter to a child for life, some records, such as agreements and records that may help a donor-conceived person later, are kept long-term in secure storage.</li>
          <li><strong>Financial records</strong>: at least six years, as required by Canadian tax law.</li>
        </ul>
        <p>When information is no longer needed, we securely delete it or anonymize it.</p>

        <h2 id="your-rights">13. Your rights and choices</h2>
        <p>You can ask us to:</p>
        <ul>
          <li>Tell you what personal information we hold about you, how we use it, and who we have shared it with.</li>
          <li>Give you a copy of it, including in a commonly used electronic format where the law provides.</li>
          <li>Correct anything that is inaccurate or incomplete.</li>
          <li>Delete it, or stop using it for a particular purpose such as marketing.</li>
          <li>Withdraw your consent, or remove your profile from a gallery.</li>
        </ul>
        <p>
          Send your request to our Privacy Officer (section 17). We may need to confirm your identity first. We
          will respond within 30 days, and tell you if we need more time. Access is free in most cases. If we
          cannot fully meet a request, for example because we must keep a record by law or because it contains
          another person&apos;s information, we will explain why. For deletion requests from Facebook or Instagram
          lead forms, see our <a href="/data-deletion">Data Deletion Instructions</a>.
        </p>
        <p>
          If you are not satisfied with our response, you can contact the{' '}
          <a href="https://www.priv.gc.ca/" target="_blank" rel="noopener noreferrer">Office of the Privacy Commissioner of Canada</a>,
          or, in Quebec, the{' '}
          <a href="https://www.cai.gouv.qc.ca/" target="_blank" rel="noopener noreferrer">Commission d&apos;accès à l&apos;information</a>.
          Residents of other countries may also have rights under their local laws, and we will honour them where
          they apply.
        </p>

        <h2 id="breaches">14. Privacy breaches</h2>
        <p>
          If a privacy breach creates a real risk of significant harm to you, we will tell you as soon as feasible,
          report it to the Privacy Commissioner of Canada (and the Commission d&apos;accès à l&apos;information where
          required), and keep a record of it, as the law requires.
        </p>

        <h2 id="children">15. Children</h2>
        <p>
          Our website and services are for adults. We do not knowingly collect information from anyone under 18
          through our website or forms. Information about children born through a journey is part of the client
          record and is handled with the same care as all sensitive information. Please do not submit a
          child&apos;s personal information through a public form or ad.
        </p>

        <h2 id="changes">16. Changes to this policy</h2>
        <p>
          We may update this policy as our services, tools, or the law change. The &quot;last updated&quot; date at
          the top shows when it last changed. If we make a significant change to how we use your information, we
          will let current clients know directly.
        </p>

        <h2 id="contact">17. Contact our Privacy Officer</h2>
        <p>
          Robyn Price, Executive Director, is CSO&apos;s Privacy Officer and is responsible for our compliance with
          this policy and privacy law. Please reach out with any question, concern, or request:
        </p>
        <address className={styles.address}>
          <strong>Privacy Officer, Canadian Surrogacy Options Inc.</strong><br />
          Unit 1-180 Shearson Crescent<br />
          Cambridge, Ontario N1T 1P4, Canada<br />
          Email: <a href="mailto:robyn@canadiansurrogacyoptions.com?subject=Privacy%20request">robyn@canadiansurrogacyoptions.com</a><br />
          Phone or text: <a href="tel:+18774014175">1-877-401-4175</a>
        </address>

        <p className={styles.notice}>
          CSO handles personal information in line with Canada&apos;s Personal Information Protection and Electronic
          Documents Act (PIPEDA), Quebec&apos;s Act respecting the protection of personal information in the private
          sector (Law 25) where it applies, and Canada&apos;s Anti-Spam Legislation (CASL). This policy is not legal
          advice about your own situation.
        </p>
      </main>
    </>
  );
}
