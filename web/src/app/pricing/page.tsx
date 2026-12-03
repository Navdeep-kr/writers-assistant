import React from 'react';
import type { Metadata } from 'next';
import PricingClient from './pricing-client';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://writers-assistant-git-main-navdeep-kr.vercel.app';

export const metadata: Metadata = {
  title: "Pricing & Plans — Transparent Subscription Tiers",
  description: "Explore affordable pricing plans for Writers Assistant. Free forever plan available. Upgrade to Pro for unlimited paraphrasing, ATS resume templates, and multi-modal file imports.",
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: "Pricing & Plans — Writers Assistant",
    description: "Start free or unlock unlimited Pro writing intelligence for just $9.99/mo.",
    url: `${siteUrl}/pricing`,
  }
};

export default function PricingPage() {
  return <PricingClient />;
}
