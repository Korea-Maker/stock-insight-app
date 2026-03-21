"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  BarChart2,
  BarChart3,
  Calendar,
  CheckCircle,
  Cpu,
  FileText,
  Globe,
  Lock,
  Menu,
  PlayCircle,
  RefreshCw,
  Search,
  Shield,
  Star,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { ThemeToggle } from '@/components/Theme/ThemeToggle';
import { AnalysisResult } from '@/components/Analysis/AnalysisResult';
import type { StockInsight } from '@/types/stock';

/* ── Demo Insight Data ── */
const demoInsight: StockInsight = {
  id: 0,
  stock_code: "AAPL",
  stock_name: "Apple Inc.",
  market: "US",
  timeframe: "mid",
  created_at: new Date().toISOString().slice(0, -1),
  deep_research: `Apple은 현재 AI 혁신의 중심에 서 있습니다. iPhone 16 시리즈에 탑재된 Apple Intelligence와 M4 칩의 뛰어난 AI 연산 능력은 하드웨어-소프트웨어 통합 전략의 정점을 보여줍니다.

서비스 부문이 전체 매출의 25%를 넘어서며 수익성 높은 구독 기반 비즈니스로 성공적으로 전환 중입니다. App Store, Apple Music, iCloud, Apple TV+가 안정적인 현금 흐름을 창출하고 있습니다.

Vision Pro를 통한 공간 컴퓨팅 시장 진출은 장기적 성장 동력이 될 전망입니다. 초기 판매량은 제한적이나, Apple 생태계와의 연동을 통해 점진적 확산이 예상됩니다.

중국 시장에서의 경쟁 심화와 반독점 규제는 단기 리스크 요인이지만, 인도 시장 확대와 제조 다변화 전략이 이를 상쇄할 것으로 분석됩니다.`,
  recommendation: "buy",
  confidence_level: "high",
  recommendation_reason: "강력한 생태계, AI 혁신 리더십, 서비스 매출 성장, 안정적인 현금 흐름을 바탕으로 중기 투자에 적합합니다. 현재 밸류에이션은 프리미엄이나, 성장 잠재력을 감안하면 정당화됩니다.",
  risk_score: 4,
  risk_analysis: {
    volatility: "보통",
    company_specific: "낮음",
    industry: "보통",
    macro: "보통",
    liquidity: "매우 낮음",
    regulatory: "보통",
  },
  current_price: 237.59,
  price_change_1d: 1.24,
  price_change_1w: 3.87,
  price_change_1m: -2.15,
  market_sentiment: "bullish",
  sentiment_details: {
    overall: "기관 투자자들의 긍정적 전망이 우세하며, AI 통합 전략에 대한 기대감이 높습니다.",
    institutional: "순매수",
    short_interest: "1.2%",
  },
  key_summary: [
    "Apple Intelligence와 M4 칩으로 AI 시대 선도",
    "서비스 매출 25% 돌파, 고마진 구독 비즈니스 성장",
    "Vision Pro로 공간 컴퓨팅 시장 선점",
    "인도 시장 확대로 중국 의존도 분산",
  ],
  current_drivers: {
    news_based: "iPhone 16 Pro 시리즈 판매 호조, Apple Intelligence 기능 확대 발표",
    technical: "200일 이동평균선 상회, RSI 55 중립 구간",
    fundamental: "서비스 부문 연간 성장률 12%, 자사주 매입 프로그램 지속",
  },
  future_catalysts: {
    short_term: "2025년 1분기 실적 발표, 새로운 AI 기능 업데이트",
    mid_term: "Vision Pro 2세대 출시, 인도 생산 시설 확대",
    long_term: "자율주행 프로젝트 진전, AR 글래스 출시 가능성",
  },
  ai_model: "GPT-4o-mini",
  processing_time_ms: 8500,
};

/* ── Animation Variants ── */
const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const springTransition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1] as const,
};

/* ── Animated Counter Component ── */
function AnimatedCounter({
  target,
  suffix = '',
  decimal = false,
}: {
  target: number;
  suffix?: string;
  decimal?: boolean;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = performance.now();

          function update(currentTime: number) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(target * eased);
            if (progress < 1) requestAnimationFrame(update);
          }

          requestAnimationFrame(update);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const display = decimal
    ? count.toFixed(1)
    : Math.floor(count).toLocaleString();

  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {display}{suffix}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   LANDING PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  }, []);

  const openMobileMenu = useCallback(() => {
    setMobileMenuOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  return (
    <div className="relative min-h-[100dvh]">

      {/* ── Gradient Mesh Background ── */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[20%] left-[15%] w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, oklch(0.76 0.16 164) 0%, transparent 70%)', animation: 'meshRotate 45s linear infinite' }}
        />
        <div
          className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, oklch(0.76 0.16 164) 0%, transparent 70%)', animation: 'meshRotate 60s linear infinite reverse' }}
        />
        <div
          className="absolute top-[60%] left-[50%] w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, oklch(0.70 0.12 45) 0%, transparent 70%)', animation: 'meshRotate 50s linear infinite' }}
        />
      </div>


      {/* ═══════════════════════════════════════════ */}
      {/* NAVIGATION — Floating Glass Pill            */}
      {/* ═══════════════════════════════════════════ */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-5 inset-x-0 z-50 flex justify-center px-4"
      >
        <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-full backdrop-blur-2xl bg-background/60 border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.4)] glass-edge w-full max-w-2xl">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 pl-1 group flex-shrink-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/15 ring-1 ring-primary/25 spring-hover group-hover:scale-110 group-active:scale-95">
              <TrendingUp className="h-4 w-4 text-primary group-hover:rotate-12 spring-hover" />
            </div>
            <span className="text-sm font-bold tracking-tight hidden sm:inline">Stock Insight</span>
          </Link>

          {/* Nav Links — Desktop */}
          <div className="hidden md:flex items-center gap-1">
            <a href="#features" className="px-3 py-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground rounded-full hover:bg-white/[0.06] spring-hover">
              기능
            </a>
            <a href="#how-it-works" className="px-3 py-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground rounded-full hover:bg-white/[0.06] spring-hover">
              사용 방법
            </a>
            <a href="#testimonials" className="px-3 py-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground rounded-full hover:bg-white/[0.06] spring-hover">
              후기
            </a>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-primary-foreground text-[13px] font-semibold spring-hover hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(52,211,153,0.25)] active:scale-[0.97]"
            >
              <span>시작하기</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {/* Hamburger — Mobile Only */}
            <button
              onClick={openMobileMenu}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/[0.06] spring-hover"
              aria-label="메뉴 열기"
            >
              <Menu className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[55] backdrop-blur-3xl bg-background/90 flex flex-col items-center justify-center gap-6">
          <button
            onClick={closeMobileMenu}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center"
            aria-label="메뉴 닫기"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
          <a href="#features" onClick={closeMobileMenu} className="text-2xl font-semibold hover:text-primary spring-hover">기능</a>
          <a href="#how-it-works" onClick={closeMobileMenu} className="text-2xl font-semibold hover:text-primary spring-hover">사용 방법</a>
          <a href="#testimonials" onClick={closeMobileMenu} className="text-2xl font-semibold hover:text-primary spring-hover">후기</a>
          <Link href="/dashboard" onClick={closeMobileMenu} className="mt-4 px-8 py-4 rounded-full bg-primary text-primary-foreground text-lg font-bold spring-hover hover:scale-[1.03]">
            지금 시작하기
          </Link>
        </div>
      )}


      {/* ═══════════════════════════════════════════ */}
      {/* HERO — Split Layout                         */}
      {/* ═══════════════════════════════════════════ */}
      <section className="min-h-[100dvh] flex items-center pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left — Text Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="lg:col-span-7 break-keep"
            >
              <motion.div variants={fadeInUp} transition={springTransition}>
                <span className="eyebrow-tag">
                  <BarChart3 className="h-3.5 w-3.5" />
                  AI 주식 딥리서치 플랫폼
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                transition={springTransition}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mt-6"
              >
                종목 입력부터<br />
                리포트까지, <span className="text-primary">3분</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                transition={springTransition}
                className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[55ch] mt-6"
              >
                실시간 시장 데이터와 AI 분석 엔진이 투자 의사결정에 필요한 핵심 인사이트를 정리합니다. 종목코드 하나면 충분합니다.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                transition={springTransition}
                className="flex flex-col sm:flex-row items-start gap-4 mt-10"
              >
                <Link
                  href="/dashboard"
                  className="group flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground text-lg font-semibold spring-hover hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(52,211,153,0.2)] active:scale-[0.98]"
                >
                  <span>무료로 시작하기</span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/10 dark:bg-black/20">
                    <ArrowRight className="h-4 w-4 spring-hover group-hover:translate-x-0.5" />
                  </span>
                </Link>
                <a
                  href="#how-it-works"
                  className="flex items-center gap-2 px-6 py-4 rounded-full text-muted-foreground text-base font-medium hover:text-foreground hover:bg-white/[0.04] spring-hover border border-transparent hover:border-white/[0.08]"
                >
                  <PlayCircle className="h-5 w-5" />
                  <span>작동 방식 보기</span>
                </a>
              </motion.div>
            </motion.div>

            {/* Right — Analysis Card Preview */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              className="lg:col-span-5"
              style={{ animation: 'floatSlow 6s ease-in-out infinite' }}
            >
              <div className="card-bezel-outer">
                <div className="card-bezel-inner p-6 space-y-5">
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                        <BarChart2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-bold">Apple Inc.</div>
                        <div className="text-xs text-muted-foreground">AAPL · 미국</div>
                      </div>
                    </div>
                    <span className="badge-success">
                      <ArrowUp className="h-3.5 w-3.5" />
                      Buy
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-end justify-between pt-1">
                    <div>
                      <div className="text-3xl font-bold tracking-tight">$237.59</div>
                      <div className="text-sm font-medium text-success mt-0.5">+1.24% 오늘</div>
                    </div>
                    <div className="text-right text-xs text-muted-foreground space-y-0.5">
                      <div>1주 <span className="text-success">+3.87%</span></div>
                      <div>1개월 <span className="text-error">-2.15%</span></div>
                    </div>
                  </div>

                  <div className="divider !bg-white/[0.06]" />

                  {/* Risk Score */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">리스크 스코어</span>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[...Array(4)].map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-full bg-primary" />
                        ))}
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-full bg-muted" />
                        ))}
                      </div>
                      <span className="text-xs font-semibold">4/10</span>
                    </div>
                  </div>

                  {/* Key Points */}
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">핵심 포인트</div>
                    <div className="space-y-1.5">
                      {[
                        'Apple Intelligence와 M4 칩으로 AI 시대 선도',
                        '서비스 매출 25% 돌파, 고마진 구독 성장',
                        '인도 시장 확대로 중국 의존도 분산',
                      ].map((point, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-4 h-4 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                            {i + 1}
                          </div>
                          <span className="text-xs text-muted-foreground leading-relaxed">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-end pt-1 text-[11px] text-muted-foreground/60">
                    <span>신뢰도: 높음 · 3.2초</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════ */}
      {/* METRICS STRIP — Social Proof Numbers        */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-12 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: 12847, suffix: '+', label: '분석 리포트 생성' },
              { value: 4.87, suffix: '/5.0', label: '사용자 만족도', decimal: true, static: true },
              { value: 3, suffix: '분', label: '평균 분석 소요시간', highlight: true, static: true },
              { value: 98.7, suffix: '%', label: '분석 완료율', decimal: true },
            ].map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...springTransition, delay: i * 0.08 }}
                className="text-center break-keep"
              >
                <div className={`text-3xl md:text-4xl font-bold tracking-tight ${metric.highlight ? 'text-primary' : ''}`}>
                  {metric.static ? (
                    <>{metric.value}{metric.suffix}</>
                  ) : (
                    <AnimatedCounter target={metric.value} suffix={metric.suffix} decimal={metric.decimal} />
                  )}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════ */}
      {/* FEATURES — Asymmetric Bento Grid            */}
      {/* ═══════════════════════════════════════════ */}
      <section id="features" className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springTransition}
            className="mb-16 max-w-2xl break-keep"
          >
            <span className="eyebrow-tag">핵심 기능</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mt-4">
              데이터를 인사이트로,<br />인사이트를 결정으로
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mt-4">
              복잡한 시장 데이터를 AI가 분석하고 정리하여, 투자에 필요한 핵심만 전달합니다.
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">

            {/* Large — Deep Research */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springTransition}
              className="md:col-span-7"
            >
              <div className="h-full glass-card glass-card-hover p-8 md:p-10 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 spring-hover group-hover:scale-110 group-hover:bg-primary/15">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight break-keep">딥리서치 분석 엔진</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 break-keep max-w-[50ch]">
                  기업 펀더멘털, 기술적 지표, 뉴스 센티먼트를 종합 분석합니다. 단순 데이터 나열이 아닌, 투자 판단에 필요한 맥락과 근거를 제공합니다.
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-6 text-sm text-muted-foreground">
                  {['펀더멘털 분석', '기술적 분석', '뉴스 분석'].map((tag) => (
                    <span key={tag} className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Small — Real-time Data */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springTransition, delay: 0.1 }}
              className="md:col-span-5"
            >
              <div className="h-full glass-card glass-card-hover p-8 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 spring-hover group-hover:scale-110 group-hover:bg-primary/15">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold tracking-tight break-keep">실시간 시장 데이터</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 break-keep">
                  Finnhub API 기반으로 최신 가격, 변동률, 거래량을 실시간으로 반영합니다.
                </p>
              </div>
            </motion.div>

            {/* Small — Timeframe */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springTransition, delay: 0.2 }}
              className="md:col-span-5"
            >
              <div className="h-full glass-card glass-card-hover p-8 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 spring-hover group-hover:scale-110 group-hover:bg-primary/15">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold tracking-tight break-keep">맞춤 투자기간 전략</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 break-keep">
                  단기, 중기, 장기 각 투자 시계에 최적화된 전략과 촉매 요인을 분리하여 분석합니다.
                </p>
              </div>
            </motion.div>

            {/* Large — Risk Scoring */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springTransition, delay: 0.3 }}
              className="md:col-span-7"
            >
              <div className="h-full glass-card glass-card-hover p-8 md:p-10 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 spring-hover group-hover:scale-110 group-hover:bg-primary/15">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight break-keep">다차원 리스크 평가</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 break-keep max-w-[50ch]">
                  변동성, 기업 고유 리스크, 산업 리스크, 거시경제, 유동성, 규제 등 6개 축으로 위험도를 세밀하게 평가합니다.
                </p>
                {/* Mini Risk Visual */}
                <div className="flex items-center gap-4 mt-6 p-4 rounded-xl glass-card">
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => <div key={`g${i}`} className="w-3 h-3 rounded-full bg-primary" />)}
                    {[...Array(2)].map((_, i) => <div key={`y${i}`} className="w-3 h-3 rounded-full bg-warning" />)}
                    {[...Array(5)].map((_, i) => <div key={`d${i}`} className="w-3 h-3 rounded-full bg-muted" />)}
                  </div>
                  <span className="text-sm text-muted-foreground">리스크 5/10 — 보통</span>
                </div>
              </div>
            </motion.div>

            {/* Full-Width — Sentiment */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springTransition, delay: 0.4 }}
              className="md:col-span-12"
            >
              <div className="glass-card glass-card-hover p-8 md:p-10 group">
                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center spring-hover group-hover:scale-110 group-hover:bg-primary/15">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 break-keep">
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight">시장 심리 & 센티먼트 분석</h3>
                    <p className="text-muted-foreground leading-relaxed mt-2 max-w-[65ch]">
                      기관 투자자 동향, 공매도 비율, 전체 투자 심리를 분석하여 시장이 해당 종목을 어떻게 바라보고 있는지 한눈에 파악할 수 있습니다.
                    </p>
                  </div>
                  <div className="flex gap-3 flex-shrink-0">
                    <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/15">강세</span>
                    <span className="px-4 py-2 rounded-full glass-card text-muted-foreground text-sm font-medium">중립</span>
                    <span className="px-4 py-2 rounded-full glass-card text-muted-foreground text-sm font-medium">약세</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════ */}
      {/* HOW IT WORKS — Zig-Zag with UI Mockups      */}
      {/* ═══════════════════════════════════════════ */}
      <section id="how-it-works" className="py-24 md:py-32 lg:py-40 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header — Right Aligned for variance */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springTransition}
            className="mb-20 max-w-2xl ml-auto text-right break-keep"
          >
            <span className="eyebrow-tag">사용 방법</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mt-4">
              복잡한 과정 없이,<br />바로 분석을 시작하세요
            </h2>
          </motion.div>

          <div className="space-y-16 md:space-y-24">

            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springTransition}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center"
            >
              <div className="md:col-span-5 break-keep">
                <div className="text-7xl md:text-8xl font-bold text-primary/10 leading-none">01</div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mt-2">종목 검색</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 max-w-[40ch]">
                  종목코드나 회사명을 입력하면 실시간 자동완성으로 원하는 종목을 빠르게 찾을 수 있습니다.
                </p>
              </div>
              <div className="md:col-span-7">
                <div className="glass-card glass-edge p-6">
                  <div className="flex items-center gap-3 px-5 py-4 rounded-xl glass-card">
                    <Search className="h-5 w-5 text-muted-foreground" />
                    <span className="text-muted-foreground">AAPL</span>
                    <span className="ml-auto text-xs text-muted-foreground/50">Enter</span>
                  </div>
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/5 border border-primary/10">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Globe className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Apple Inc.</div>
                        <div className="text-xs text-muted-foreground">AAPL · 미국</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg">
                      <div className="w-8 h-8 rounded-lg glass-card flex items-center justify-center">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground">Applied Materials</div>
                        <div className="text-xs text-muted-foreground/60">AMAT · 미국</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 2 — Reversed */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springTransition}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center"
            >
              <div className="md:col-span-7 md:order-1 order-2">
                <div className="glass-card glass-edge p-6">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-4">투자 기간 선택</div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col items-center gap-1 px-4 py-5 rounded-xl glass-card spring-hover cursor-pointer hover:bg-white/[0.05]">
                      <span className="font-bold text-muted-foreground">단기</span>
                      <span className="text-xs text-muted-foreground/60">1-3개월</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 px-4 py-5 rounded-xl border-2 border-primary bg-primary/10 cursor-pointer">
                      <span className="font-bold text-primary">중기</span>
                      <span className="text-xs text-primary/70">3-12개월</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 px-4 py-5 rounded-xl glass-card spring-hover cursor-pointer hover:bg-white/[0.05]">
                      <span className="font-bold text-muted-foreground">장기</span>
                      <span className="text-xs text-muted-foreground/60">1년+</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-5 md:order-2 order-1 md:text-right break-keep">
                <div className="text-7xl md:text-8xl font-bold text-primary/10 leading-none">02</div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mt-2">투자기간 선택</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 max-w-[40ch] md:ml-auto">
                  단기, 중기, 장기 중 투자 목표에 맞는 기간을 선택하세요. 각 시계에 맞는 전략이 달라집니다.
                </p>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springTransition}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center"
            >
              <div className="md:col-span-5 break-keep">
                <div className="text-7xl md:text-8xl font-bold text-primary/10 leading-none">03</div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mt-2">리포트 확인</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 max-w-[40ch]">
                  AI가 생성한 종합 분석 리포트를 확인하세요. 투자 의견, 리스크, 시장 심리, 촉매 요인까지 한눈에 정리됩니다.
                </p>
              </div>
              <div className="md:col-span-7">
                <div className="glass-card glass-edge p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-sm">분석 리포트 완료</span>
                    </div>
                    <span className="text-xs text-muted-foreground">3.2초 소요</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { value: 'Buy', label: '투자 의견', accent: true },
                      { value: '4/10', label: '리스크', accent: false },
                      { value: '강세', label: '시장 심리', accent: true },
                    ].map((item) => (
                      <div key={item.label} className="p-3 rounded-xl glass-card">
                        <div className={`font-bold ${item.accent ? 'text-primary' : ''}`}>{item.value}</div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">{item.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed break-keep">
                    &ldquo;강력한 생태계, AI 리더십, 서비스 매출 성장, 안정적인 현금 흐름을 바탕으로 중기 투자에 적합합니다...&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════ */}
      {/* DEMO REPORT — Actual Analysis Output         */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 md:py-32 lg:py-40 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springTransition}
            className="mb-12 break-keep"
          >
            <span className="eyebrow-tag">
              <FileText className="h-3.5 w-3.5" />
              실제 분석 리포트
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mt-4">
              이런 리포트를 받아보실 수 있습니다
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mt-4 max-w-[60ch]">
              Apple(AAPL) 중기 투자 분석 결과입니다. 종목코드만 입력하면 동일한 수준의 상세 리포트가 생성됩니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springTransition, delay: 0.15 }}
            className="max-w-5xl mx-auto"
          >
            <div className="card-bezel-outer">
              <div className="card-bezel-inner p-6 md:p-8">
                <AnalysisResult insight={demoInsight} />
              </div>
            </div>
          </motion.div>

          {/* CTA below demo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springTransition, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground text-base font-semibold spring-hover hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(52,211,153,0.2)] active:scale-[0.98]"
            >
              <span>나도 분석 받아보기</span>
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black/10 dark:bg-black/20">
                <ArrowRight className="h-3.5 w-3.5 spring-hover group-hover:translate-x-0.5" />
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mt-4">분석 1회당 3,900원 · 3분 내 결과 확인</p>
          </motion.div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════ */}
      {/* TESTIMONIALS — Masonry Layout               */}
      {/* ═══════════════════════════════════════════ */}
      <section id="testimonials" className="py-24 md:py-32 lg:py-40 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springTransition}
            className="text-center mb-16 break-keep"
          >
            <span className="eyebrow-tag">사용자 후기</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mt-4">
              투자자들이 직접 경험한 결과
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* Testimonial 1 — Tall */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springTransition}
            >
              <div className="glass-card glass-card-hover p-8 break-keep">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-primary fill-primary" />)}
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  &ldquo;매번 증권사 리포트를 찾아 읽는 게 번거로웠는데, 종목코드만 넣으면 핵심만 정리해주니까 의사결정 속도가 확실히 빨라졌습니다. 특히 리스크 스코어링이 직관적이라 포트폴리오 리밸런싱에 많이 활용하고 있습니다.&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border/40">
                  <img src="https://i.pravatar.cc/150?u=yoonseo-ha" alt="" className="w-10 h-10 rounded-full" loading="lazy" />
                  <div>
                    <div className="text-sm font-semibold">하윤서</div>
                    <div className="text-xs text-muted-foreground">포트폴리오 매니저 · 브릿지웍스</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 — Medium + Stat Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springTransition, delay: 0.1 }}
              className="space-y-5"
            >
              <div className="glass-card glass-card-hover p-8 break-keep">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-primary fill-primary" />)}
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  &ldquo;미국 주식 투자를 시작하면서 정보 비대칭이 가장 큰 장벽이었는데, 이 서비스 덕분에 영문 리서치를 일일이 읽지 않아도 됩니다.&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border/40">
                  <img src="https://i.pravatar.cc/150?u=dohyun-park" alt="" className="w-10 h-10 rounded-full" loading="lazy" />
                  <div>
                    <div className="text-sm font-semibold">박도현</div>
                    <div className="text-xs text-muted-foreground">스타트업 대표 · 베리파이</div>
                  </div>
                </div>
              </div>
              {/* Stat Card */}
              <div className="rounded-2xl bg-primary/[0.06] border border-primary/15 p-6 text-center">
                <div className="text-3xl font-bold text-primary">93%</div>
                <div className="text-sm text-muted-foreground mt-1 break-keep">리포트 내용이 투자 판단에<br />도움이 되었다고 응답</div>
              </div>
            </motion.div>

            {/* Testimonial 3 — Tall */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springTransition, delay: 0.2 }}
            >
              <div className="glass-card glass-card-hover p-8 break-keep">
                <div className="flex gap-1 mb-5">
                  {[...Array(4)].map((_, i) => <Star key={i} className="h-4 w-4 text-primary fill-primary" />)}
                  <Star className="h-4 w-4 text-muted" />
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  &ldquo;AI 분석이라고 하면 뜬구름 잡는 내용이 많은데, 여기는 구체적인 수치와 근거를 같이 보여줘서 신뢰가 갑니다. 투자기간별로 다른 관점의 분석을 제공하는 것도 좋고, 미래 촉매 파트는 특히 유용합니다. 한 가지 아쉬운 점은 한국 주식도 지원됐으면 합니다.&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border/40">
                  <img src="https://i.pravatar.cc/150?u=seojin-lee" alt="" className="w-10 h-10 rounded-full" loading="lazy" />
                  <div>
                    <div className="text-sm font-semibold">이서진</div>
                    <div className="text-xs text-muted-foreground">리서치 애널리스트 · 넥스트비전</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════ */}
      {/* CTA — Full-Bleed Conversion                 */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 md:py-32 lg:py-40 border-t border-border/40 relative overflow-hidden">
        {/* CTA Glow */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.08]"
            style={{ background: 'radial-gradient(circle, oklch(0.76 0.16 164) 0%, transparent 70%)' }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={springTransition}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center break-keep"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            다음 투자 결정,<br />
            <span className="text-primary">데이터로 검증하세요</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-6 max-w-[50ch] mx-auto">
            종목코드 하나면 3분 안에 전문가급 분석 리포트를 받아볼 수 있습니다. 지금 바로 시작하세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="/dashboard"
              className="group flex items-center gap-3 px-10 py-5 rounded-full bg-primary text-primary-foreground text-lg font-bold spring-hover hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(52,211,153,0.25)] active:scale-[0.98]"
            >
              <span>무료로 시작하기</span>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/10 dark:bg-black/20">
                <ArrowRight className="h-4 w-4 spring-hover group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-6">분석 1회당 3,900원 · 분석 실패 시 자동 환불</p>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-6 mt-10 text-xs text-muted-foreground/60">
            <span className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              SSL 암호화
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5" />
              안전 결제
            </span>
            <span className="flex items-center gap-1.5">
              <RefreshCw className="h-3.5 w-3.5" />
              실패 시 환불
            </span>
          </div>
        </motion.div>
      </section>


      {/* ═══════════════════════════════════════════ */}
      {/* FOOTER — Minimal                            */}
      {/* ═══════════════════════════════════════════ */}
      <footer className="py-12 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center ring-1 ring-primary/25">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="text-sm font-bold tracking-tight">Stock Insight</span>
            </div>

            <p className="text-xs text-muted-foreground/60 text-center max-w-md break-keep">
              본 서비스는 정보 제공 목적이며, 투자 자문이 아닙니다. 투자의 최종 책임은 본인에게 있습니다.
            </p>

            <div className="flex items-center gap-5 text-xs text-muted-foreground">
              <Link href="/dashboard" className="hover:text-foreground spring-hover">분석</Link>
              <Link href="/history" className="hover:text-foreground spring-hover">히스토리</Link>
            </div>
          </div>

          <div className="text-center mt-8 text-[11px] text-muted-foreground/40">
            &copy; 2026 Stock Insight. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
