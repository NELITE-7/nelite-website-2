'use client';
import { useState } from 'react';
import PageHero from '@/components/PageHero';

const privacy = [
  {
    h: '1. Introduction',
    p: 'NELITE Digital Reality Systems ("NELITE", "we", "our", or "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our products and services.',
  },
  {
    h: '2. Information We Collect',
    p: 'We may collect information you provide directly — when you create an account, contact us, apply for a position, or request a demo. This includes name, email, organization, job title, and communication content. We also collect usage data automatically through cookies and similar technologies including IP address, browser type, and pages viewed.',
  },
  {
    h: '3. How We Use Your Information',
    p: 'We use collected information to respond to enquiries, provide requested services, improve our website and product experiences, send relevant communications (with your consent), process applications, and comply with legal obligations.',
  },
  {
    h: '4. Data Sharing',
    p: 'We do not sell your personal information. We may share data with trusted service providers who assist in operating our website and products, subject to confidentiality agreements. We may also disclose information if required by law or to protect the rights and safety of NELITE and its users.',
  },
  {
    h: '5. Data Retention',
    p: 'We retain personal information for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required or permitted by law. You may request deletion of your data at any time.',
  },
  {
    h: '6. Security',
    p: 'We implement industry-standard technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction. No method of transmission over the internet is 100% secure, however, and we cannot guarantee absolute security.',
  },
  {
    h: '7. Your Rights',
    p: 'You have the right to access, correct, or delete your personal data, to object to its processing, and to request data portability where applicable. To exercise these rights, contact us at privacy@nelite.io.',
  },
  {
    h: '8. Contact',
    p: 'If you have questions about this Privacy Policy, please contact our Data Privacy Officer at privacy@nelite.io or write to us at our Lagos headquarters.',
  },
];

const terms = [
  {
    h: '1. Acceptance of Terms',
    p: 'By accessing or using the NELITE website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.',
  },
  {
    h: '2. Use of Services',
    p: 'You agree to use NELITE services only for lawful purposes and in accordance with these Terms. You may not use our services to transmit harmful, offensive, or infringing content, or to interfere with the security or integrity of our systems.',
  },
  {
    h: '3. Intellectual Property',
    p: 'All content on this website — including text, graphics, logos, product names, and software — is the property of NELITE or its licensors and is protected by applicable intellectual property laws. Unauthorized use is prohibited.',
  },
  {
    h: '4. Products and Services',
    p: 'NELITE products and services are provided subject to separate product agreements. Access to products requires an active agreement and authorized credentials. Unauthorized access or reverse engineering of NELITE products is strictly prohibited.',
  },
  {
    h: '5. Disclaimer of Warranties',
    p: 'The website is provided "as is" without warranties of any kind, either express or implied. NELITE does not warrant that the site will be uninterrupted or error-free. We are not responsible for damages arising from your use of the website.',
  },
  {
    h: '6. Limitation of Liability',
    p: 'To the maximum extent permitted by law, NELITE shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services, even if advised of the possibility of such damages.',
  },
  {
    h: '7. Governing Law',
    p: 'These Terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes shall be subject to the exclusive jurisdiction of the courts of Lagos State.',
  },
  {
    h: '8. Changes to Terms',
    p: 'NELITE reserves the right to update these Terms at any time. We will notify users of significant changes via email or prominent notice on our website. Continued use constitutes acceptance of the updated Terms.',
  },
];

export default function LegalPage() {
  const [tab, setTab] = useState('privacy');

  const content = tab === 'privacy' ? privacy : terms;

  return (
    <>
      <PageHero
        label="// Legal"
        title="Privacy &"
        highlight="Terms"
        subtitle="NELITE is committed to transparency, trust, and responsible handling of all data and relationships."
      />

      {/* Tabs */}
      <div className="px-[6%] border-b border-n flex gap-0 mb-0">
        {[
          { id: 'privacy', label: 'Privacy Policy' },
          { id: 'terms',   label: 'Terms of Service' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-6 py-3 font-mono text-[0.72rem] tracking-[0.18em] uppercase transition-all border-b-2 -mb-px ${
              tab === t.id
                ? 'text-n-cyan border-n-cyan'
                : 'text-n-muted border-transparent hover:text-n-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <section className="px-[6%] py-14 pb-32 max-w-3xl">
        <div className="flex flex-col gap-8">
          {content.map((c) => (
            <div key={c.h}>
              <h2 className="font-orbitron font-bold text-[0.95rem] tracking-wide text-n-white mb-3">
                {c.h}
              </h2>
              <p className="text-[0.95rem] text-n-muted leading-relaxed">{c.p}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 font-mono text-[0.62rem] tracking-[0.12em] text-n-dim">
          Last updated: May 2025 · NELITE Digital Reality Systems
        </p>
      </section>
    </>
  );
}
