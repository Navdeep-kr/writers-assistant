'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../info-page.module.css';
import GlassButton from '@/components/ui/GlassButton';
import { CheckCircle, X } from 'lucide-react';
import { useAuth } from '@/context/auth-context';

export default function PricingClient() {
  const router = useRouter();
  const { user, openAuthModal } = useAuth();
  const [annual, setAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'team' | null>(null);

  const proPrice = annual ? '$7.99' : '$9.99';
  const teamPrice = annual ? '$23' : '$29';

  const handlePlanSelect = (plan: 'free' | 'pro' | 'team') => {
    if (plan === 'free') {
      router.push('/dashboard');
      return;
    }
    setSelectedPlan(plan);
  };

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Simple, Transparent Pricing</h1>
        <p className={styles.subtitle}>
          Invest in your voice. Choose the plan that fits your writing goals, from casual drafting to professional publishing.
        </p>

        {/* Billing Cycle Toggle */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '24px',
          padding: '6px',
          borderRadius: '99px',
          background: 'var(--bg-card)',
          border: '1px solid var(--glass-border-strong)'
        }}>
          <button
            type="button"
            onClick={() => setAnnual(false)}
            style={{
              padding: '8px 18px',
              borderRadius: '99px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.88rem',
              background: !annual ? 'var(--accent-blue)' : 'transparent',
              color: !annual ? '#fff' : 'var(--text-secondary)',
              transition: 'all 0.2s ease'
            }}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            style={{
              padding: '8px 18px',
              borderRadius: '99px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.88rem',
              background: annual ? 'var(--accent-cyan)' : 'transparent',
              color: annual ? '#030304' : 'var(--text-secondary)',
              transition: 'all 0.2s ease'
            }}
          >
            Annual (Save 20%)
          </button>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.grid}>
          {/* FREE PLAN */}
          <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)', padding: '3px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                  Starter • Free Forever
                </div>
                <h3 className={styles.cardTitle}>Hobbyist</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  $0<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Perfect for casual writing and students starting out.</p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '32px' }}>
                <PriceItem>All 14 Core AI Writing Tools</PriceItem>
                <PriceItem>1,500 words/day processing</PriceItem>
                <PriceItem>Standard Paraphrase & Grammar Check</PriceItem>
                <PriceItem>Offline Local Intelligence Fallback</PriceItem>
              </ul>
            </div>
            <GlassButton variant="ghost" style={{ width: '100%' }} onClick={() => handlePlanSelect('free')}>
              Get Started Free
            </GlassButton>
          </div>

          {/* PRO PLAN */}
          <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid var(--accent-cyan)', background: 'rgba(34, 211, 238, 0.05)' }}>
            <div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'inline-block', background: 'var(--accent-cyan)', color: '#000', padding: '3px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800, marginBottom: '10px', textTransform: 'uppercase' }}>
                  🔥 Most Popular
                </div>
                <h3 className={styles.cardTitle}>Pro Writer</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                  {proPrice}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Unlimited power for serious creators and researchers.</p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '32px' }}>
                <PriceItem highlight>Unlimited Words & Processing</PriceItem>
                <PriceItem highlight>8+ Premium Paraphrase Modes</PriceItem>
                <PriceItem highlight>ATS Resume Builder & 5 Designer Templates</PriceItem>
                <PriceItem highlight>Full Plagiarism Checker & AI Humanizer</PriceItem>
                <PriceItem highlight>Cloud Document Sync & Auto-Drafts</PriceItem>
                <PriceItem highlight>Priority Gemini & GPT-4o Processing</PriceItem>
              </ul>
            </div>
            <GlassButton variant="primary" style={{ width: '100%' }} glow onClick={() => handlePlanSelect('pro')}>
              Upgrade to Pro Writer →
            </GlassButton>
          </div>

          {/* TEAM PLAN */}
          <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid rgba(139, 92, 246, 0.35)' }}>
            <div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'inline-block', background: 'rgba(139, 92, 246, 0.16)', color: 'var(--accent-violet)', padding: '3px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800, marginBottom: '10px', textTransform: 'uppercase' }}>
                  Teams & Agencies
                </div>
                <h3 className={styles.cardTitle}>Team Studio</h3>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {teamPrice}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Collaborative command center for editorial teams.</p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '32px' }}>
                <PriceItem>Everything in Pro Writer included</PriceItem>
                <PriceItem>5 Team Seats & Shared Workspaces</PriceItem>
                <PriceItem>Real-Time Multi-User Co-Editing & Cursors</PriceItem>
                <PriceItem>Custom Brand Tone & Editorial Rules</PriceItem>
                <PriceItem>Centralized Billing & Priority Support</PriceItem>
              </ul>
            </div>
            <GlassButton variant="secondary" style={{ width: '100%' }} onClick={() => handlePlanSelect('team')}>
              Start Team Studio →
            </GlassButton>
          </div>
        </div>

        <section className={styles.section} style={{ marginTop: '80px' }}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div className={styles.grid}>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Can I cancel anytime?</h4>
              <p style={{ fontSize: '0.95rem' }}>Yes. You can cancel your Pro subscription with one click. Your access will remain active until the end of your billing cycle.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Do you offer student discounts?</h4>
              <p style={{ fontSize: '0.95rem' }}>We offer a 50% discount for verified educational emails. Contact our support team to apply.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Is my data safe?</h4>
              <p style={{ fontSize: '0.95rem' }}>Absolutely. We use enterprise-grade encryption and we never sell your personal data or content.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>What is the &quot;Humanizer&quot;?</h4>
              <p style={{ fontSize: '0.95rem' }}>It&apos;s our proprietary technology that adjusts the rhythm and flow of AI text to sound indistinguishable from human writing.</p>
            </div>
          </div>
        </section>

        <div className={styles.footerNote}>
          All prices are in USD. Local taxes may apply.
        </div>
      </main>

      {/* Plan Activation Modal */}
      {selectedPlan && (
        <div
          onClick={() => setSelectedPlan(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 7, 15, 0.8)',
            backdropFilter: 'blur(12px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '480px',
              background: 'var(--bg-card)',
              border: '1px solid var(--glass-border-strong)',
              borderRadius: '24px',
              padding: '32px',
              position: 'relative',
              color: 'var(--text-primary)'
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                color: 'var(--text-secondary)',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
            </button>

            <div style={{ display: 'inline-block', background: 'rgba(34, 211, 238, 0.12)', color: 'var(--accent-cyan)', padding: '4px 12px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase' }}>
              {selectedPlan === 'pro' ? `Pro Writer • ${proPrice}/mo` : `Team Studio • ${teamPrice}/mo`}
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '10px' }}>
              {selectedPlan === 'pro' ? 'Activate Pro Writer' : 'Set Up Team Studio'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '24px' }}>
              {user
                ? `Signed in as ${user.email}. All 14 AI tools are currently unlocked for you in the Writing Dashboard while self-serve card checkout is being finalized.`
                : 'Create your free account to unlock the complete Writing Dashboard immediately, or contact our team to reserve Pro / Team seat billing.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <GlassButton
                variant="primary"
                glow
                style={{ width: '100%' }}
                onClick={() => {
                  setSelectedPlan(null);
                  router.push('/dashboard');
                }}
              >
                Open Writing Dashboard Now →
              </GlassButton>
              {!user && (
                <GlassButton
                  variant="secondary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setSelectedPlan(null);
                    openAuthModal('signup');
                  }}
                >
                  Create Free Account First
                </GlassButton>
              )}
              <GlassButton
                variant="ghost"
                style={{ width: '100%' }}
                onClick={() => {
                  setSelectedPlan(null);
                  router.push('/contact');
                }}
              >
                Request Invoice / Team Onboarding
              </GlassButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const PriceItem = ({ children, highlight }: { children: React.ReactNode; highlight?: boolean }) => (
  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '0.95rem', color: highlight ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
    <CheckCircle size={16} color={highlight ? 'var(--accent-cyan)' : 'var(--text-muted)'} />
    {children}
  </li>
);
