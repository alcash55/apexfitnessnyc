'use client';

import { useState } from 'react';

import FaqSection from '@/app/home/FaqSection';
import CompareSection from '@/app/home/CompareSection';
import TrainingPreviewSection from '@/app/home/TrainingPreviewSection';
import MetricsSection from '@/app/home/MetricsSection';
import ScienceSection from '@/app/home/ScienceSection';
import StatsSection from '@/app/home/StatsSection';
import TickerSection from '@/app/home/TickerSection';
import HeroSection from '@/app/home/HeroSection';

export default function Home(): React.JSX.Element {
  const [activeMonth, setActiveMonth] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <HeroSection />

      {/* ── Ticker ───────────────────────────────────── */}
      <TickerSection />

      {/* ── Stats counters ───────────────────────────── */}
      <StatsSection />

      {/* ── Science ──────────────────────────────────── */}
      <ScienceSection />

      {/* ── Performance metrics ──────────────────────── */}
      <MetricsSection />

      {/* ── Training preview ─────────────────────────── */}
      <TrainingPreviewSection activeMonth={activeMonth} setActiveMonth={setActiveMonth} />

      {/* ── Comparison table ─────────────────────────── */}
      <CompareSection />

      {/* ── FAQ ──────────────────────────────────────── */}
      <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
    </>
  );
}
