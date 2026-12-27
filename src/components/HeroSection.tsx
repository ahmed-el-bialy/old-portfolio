import React, { useState, useEffect, useRef, Component } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  Briefcase,
  Video,
  Youtube,
  Download,
  Star,
  FolderGit2,
  Smartphone,
  RotateCcw,
  GraduationCap,
} from 'lucide-react';
import { DeveloperProfile, FEATURED_PROJECTS, Project } from '../data/portfolioData';
import { AHMED_CONFIG } from '../data/config';
import { WhatsAppLogo, TikTokLogo, InstagramLogo, FacebookLogo } from './TechLogos';
import { BrandLogoMark } from './BrandLogoMark';
import { useLanguage } from '../context/LanguageContext';
import { MagneticButton } from './MagneticButton';
import { RevioShowcaseStage } from './RevioShowcaseStage';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { usePlayStoreAppStats } from '../services/playStoreService';

interface HeroSectionProps {
  profile: DeveloperProfile;
  isDark?: boolean;
  entryReady?: boolean;
  onOpenContact?: () => void;
  onOpenResume: () => void;
  onExploreProjects: () => void;
  onExploreFeatures?: () => void;
  onOpenBooking?: () => void;
  onInspectRevio?: () => void;
  onInspectProject?: (project: Project, screenIndex?: number) => void;
  totalReposCount?: number;
  isStoreFallback?: boolean;
  onRetryStoreSync?: () => void;
}

interface HeroShowcaseBoundaryProps {
  children: React.ReactNode;
  lang: 'en' | 'ar';
  onExploreProjects: () => void;
  onRetry?: () => void;
}

interface HeroShowcaseBoundaryState {
  hasError: boolean;
}

class HeroShowcaseErrorBoundary extends Component<
  HeroShowcaseBoundaryProps,
  HeroShowcaseBoundaryState
> {
  state: HeroShowcaseBoundaryState = { hasError: false };

  static getDerivedStateFromError(): HeroShowcaseBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      const isAr = this.props.lang === 'ar';
      return (
        <div className="w-full min-h-[360px] rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1117] p-8 shadow-lg flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#0284ff]/10 border border-[#0284ff]/25 flex items-center justify-center text-[#0369a1] dark:text-[#38bdf8]">
            <Smartphone size={22} />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {isAr ? 'معاينة تطبيقات Flutter (وضع احتياطي)' : 'Flutter Apps Showcase (Fallback)'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
            {isAr
              ? 'تعذر تحميل بيانات المتجر المباشرة حالياً. يمكنك إعادة المحاولة أو استعراض جميع التطبيقات.'
              : 'Live store showcase data could not be loaded right now. You can retry or browse all apps.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onRetry?.();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0284ff] hover:bg-[#0070e0] text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
            >
              <RotateCcw size={13} />
              <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
            </button>
            <button
              type="button"
              onClick={this.props.onExploreProjects}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-white/12 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer hover:border-[#0284ff]/45 transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'عرض التطبيقات' : 'View Projects'}</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const WORK_MODE_OPTIONS = {
  en: ['Full-time', 'Freelance', 'Remote', 'Part-time', 'Hybrid', 'On-site'],
  ar: ['دوام كامل', 'عمل حر (Freelance)', 'عن بُعد (Remote)', 'دوام جزئي', 'نظام هجين', 'في مقر الشركة'],
} as const;

function useTypewriterCycle(words: readonly string[], reducedMotion: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(() => (reducedMotion ? words[0]?.length || 0 : 0));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setWordIndex(0);
    setCharCount(reducedMotion ? words[0]?.length || 0 : 0);
    setIsDeleting(false);
  }, [words, reducedMotion]);

  useEffect(() => {
    if (!words.length) return;

    if (reducedMotion) {
      const id = window.setInterval(() => {
        setWordIndex((prev) => {
          const next = (prev + 1) % words.length;
          setCharCount(words[next]?.length || 0);
          return next;
        });
      }, 2600);
      return () => window.clearInterval(id);
    }

    const activeWord = words[wordIndex % words.length] || '';

    if (!isDeleting && charCount < activeWord.length) {
      const timer = window.setTimeout(() => setCharCount((c) => c + 1), 62);
      return () => window.clearTimeout(timer);
    }

    if (!isDeleting && charCount === activeWord.length) {
      const timer = window.setTimeout(() => setIsDeleting(true), 1450);
      return () => window.clearTimeout(timer);
    }

    if (isDeleting && charCount > 0) {
      const timer = window.setTimeout(() => setCharCount((c) => Math.max(0, c - 1)), 34);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [words, wordIndex, charCount, isDeleting, reducedMotion]);

  const currentWord = words[wordIndex % words.length] || '';
  return {
    typedText: currentWord.slice(0, charCount),
    fullWord: currentWord,
  };
}

const CountUpMetric: React.FC<{
  value: string;
  trigger: boolean;
  reducedMotion: boolean;
}> = ({ value, trigger, reducedMotion }) => {
  const safeValue = typeof value === 'string' ? value : String(value ?? '');
  const match = safeValue.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(safeValue);

  useEffect(() => {
    if (!match || !trigger || reducedMotion) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const isFloat = numStr.includes('.');
    const decimals = isFloat ? numStr.split('.')[1]?.length || 1 : 0;

    if (!Number.isFinite(target) || target === 0) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 780;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted = isFloat ? current.toFixed(decimals) : Math.round(current).toString();
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, trigger, reducedMotion]);

  return <>{display}</>;
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  isDark = true,
  entryReady = true,
  onOpenContact,
  onOpenResume,
  onExploreProjects,
  onExploreFeatures,
  onOpenBooking,
  onInspectRevio,
  onInspectProject,
  totalReposCount,
  isStoreFallback = false,
  onRetryStoreSync,
}) => {
  const { lang, dir, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [rotatingWordIndex, setRotatingWordIndex] = useState(0);
  const [avatarFailedRemote, setAvatarFailedRemote] = useState(false);
  const heroFieldRef = useRef<HTMLElement>(null);
  const { data: playStats, isError: isPlayStatsError } = usePlayStoreAppStats('com.ahmed.revio');

  useEffect(() => {
    setAvatarFailedRemote(false);
  }, [profile.avatarUrl]);

  // Pull portrait directly from live GitHub avatar first; use local asset only on offline/network error
  const portraitSrc = !avatarFailedRemote
    ? profile.avatarUrl || AHMED_CONFIG.avatarLocal
    : profile.avatarLocalUrl || AHMED_CONFIG.avatarLocal;
  const facebookUrl = (profile.facebookUrl || AHMED_CONFIG.socials.facebook || '').trim();

  const workModes = WORK_MODE_OPTIONS[lang];
  const { typedText } = useTypewriterCycle(workModes, Boolean(prefersReducedMotion));

  const rotatingWords =
    Array.isArray(t?.hero?.rotatingWords) && t.hero.rotatingWords.length > 0
      ? t.hero.rotatingWords
      : ['Flutter Architecture'];

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [rotatingWords.length]);

  const displayName = AHMED_CONFIG.name[lang];

  const kpis = (() => {
    try {
      const safePlayStats = playStats && typeof playStats === 'object' ? playStats : undefined;
      const playRatingDisplay =
        typeof safePlayStats?.rating === 'string' && safePlayStats.rating.trim()
          ? `★ ${safePlayStats.rating}`
          : lang === 'ar'
          ? 'منشور'
          : 'Live';
      const playDownloadsDisplay =
        typeof safePlayStats?.downloads === 'string' && safePlayStats.downloads.trim()
          ? safePlayStats.downloads
          : '10+';
      const safeRepoTotal =
        typeof totalReposCount === 'number' && Number.isFinite(totalReposCount) && totalReposCount > 0
          ? totalReposCount
          : 13;
      const reposDisplay = `${safeRepoTotal}+`;

      const versionDisplay =
        typeof safePlayStats?.version === 'string' && safePlayStats.version.trim()
          ? ` · v${safePlayStats.version.trim()}`
          : '';

      return [
        {
          id: 'play-rating',
          icon: Star,
          sourceLabel: 'Google Play',
          value: playRatingDisplay,
          suffix: lang === 'ar' ? 'تقييم Revio' : 'Revio Rating',
          label: safePlayStats?.reviewsCount
            ? lang === 'ar'
              ? `تطبيق Revio على المتجر (${safePlayStats.reviewsCount} مراجعة)`
              : `Revio verified on Google Play (${safePlayStats.reviewsCount} reviews)`
            : lang === 'ar'
            ? 'تطبيق Revio منشور رسمياً على Google Play'
            : 'Revio published & live on Google Play',
          accentClass: 'text-emerald-700 dark:text-emerald-400',
          iconClass: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'play-downloads',
          icon: Download,
          sourceLabel: lang === 'ar' ? `المتجر${versionDisplay}` : `Store Sync${versionDisplay}`,
          value: playDownloadsDisplay,
          suffix: lang === 'ar' ? 'تحميل' : 'Downloads',
          label: lang === 'ar'
            ? 'إجمالي تثبيتات Revio من متجر Google Play'
            : 'Revio installs synced from Google Play listing',
          accentClass: 'text-[#0369a1] dark:text-[#38bdf8]',
          iconClass: 'text-[#0369a1] dark:text-[#38bdf8] bg-[#0284ff]/10 border-[#0284ff]/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'github-repos',
          icon: FolderGit2,
          sourceLabel: 'GitHub',
          value: reposDisplay,
          suffix: lang === 'ar' ? 'مستودع' : 'Repositories',
          label: lang === 'ar'
            ? 'مشاريع وتطبيقات موبايل مفتوحة المصدر'
            : 'Public Flutter & architecture codebases',
          accentClass: 'text-slate-900 dark:text-white',
          iconClass: 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/[0.06] border-slate-200 dark:border-white/10',
          onClick: onExploreProjects,
        },
        {
          id: 'ai-architecture',
          icon: GraduationCap,
          sourceLabel: lang === 'ar' ? 'هندسة التطبيقات' : 'Architecture',
          value: '2027',
          suffix: lang === 'ar' ? 'ذكاء اصطناعي' : 'AI Track',
          label: lang === 'ar'
            ? 'كلية الذكاء الاصطناعي · Clean Arch & BLoC'
            : 'Kafrelsheikh AI Faculty · Clean Arch & BLoC',
          accentClass: 'text-violet-700 dark:text-violet-300',
          iconClass: 'text-violet-700 dark:text-violet-300 bg-violet-500/10 border-violet-500/20',
          onClick: onExploreFeatures || onExploreProjects,
        },
      ];
    } catch {
      return [
        {
          id: 'play-rating',
          icon: Star,
          sourceLabel: 'Google Play',
          value: lang === 'ar' ? 'منشور' : 'Live',
          suffix: lang === 'ar' ? 'تقييم Revio' : 'Revio Rating',
          label: lang === 'ar'
            ? 'تطبيق Revio منشور رسمياً على Google Play'
            : 'Revio published & live on Google Play',
          accentClass: 'text-emerald-700 dark:text-emerald-400',
          iconClass: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'play-downloads',
          icon: Download,
          sourceLabel: lang === 'ar' ? 'إحصائيات مباشرة' : 'Store Sync',
          value: '10+',
          suffix: lang === 'ar' ? 'تحميل' : 'Downloads',
          label: lang === 'ar'
            ? 'إجمالي تثبيتات Revio من متجر Google Play'
            : 'Revio installs synced from Google Play listing',
          accentClass: 'text-[#0369a1] dark:text-[#38bdf8]',
          iconClass: 'text-[#0369a1] dark:text-[#38bdf8] bg-[#0284ff]/10 border-[#0284ff]/20',
          href: AHMED_CONFIG.socials.playstore,
        },
        {
          id: 'github-repos',
          icon: FolderGit2,
          sourceLabel: 'GitHub',
          value: `${FEATURED_PROJECTS.length}+`,
          suffix: lang === 'ar' ? 'مستودع' : 'Repositories',
          label: lang === 'ar'
            ? 'مشاريع وتطبيقات موبايل مفتوحة المصدر'
            : 'Public Flutter & architecture codebases',
          accentClass: 'text-slate-900 dark:text-white',
          iconClass: 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/[0.06] border-slate-200 dark:border-white/10',
          onClick: onExploreProjects,
        },
        {
          id: 'ai-architecture',
          icon: GraduationCap,
          sourceLabel: lang === 'ar' ? 'هندسة التطبيقات' : 'Architecture',
          value: '2027',
          suffix: lang === 'ar' ? 'ذكاء اصطناعي' : 'AI Track',
          label: lang === 'ar'
            ? 'كلية الذكاء الاصطناعي · Clean Arch & BLoC'
            : 'Kafrelsheikh AI Faculty · Clean Arch & BLoC',
          accentClass: 'text-violet-700 dark:text-violet-300',
          iconClass: 'text-violet-700 dark:text-violet-300 bg-violet-500/10 border-violet-500/20',
          onClick: onExploreFeatures || onExploreProjects,
        },
      ];
    }
  })();

  const availabilityText =
    AHMED_CONFIG.availability === 'open'
      ? lang === 'ar'
        ? 'متاح للعمل'
        : 'Open to Work'
      : lang === 'ar'
      ? 'مشغول حالياً'
      : 'Booked';

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: EASE_EDITORIAL },
    },
  };

  const currentRotatingWord = rotatingWords[rotatingWordIndex % rotatingWords.length];
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    'Flutter Mobile Developer Opportunity'
  )}`;

  const channelLinks = [
    { label: lang === 'ar' ? 'البريد' : 'Email', href: emailHref, icon: Mail, external: false },
    {
      label: lang === 'ar' ? 'اتصال' : 'Call',
      href: `tel:${profile.phone}`,
      icon: Phone,
      external: false,
    },
    { label: 'GitHub', href: profile.githubUrl, icon: Github, external: true },
    { label: 'LinkedIn', href: profile.linkedinUrl, icon: Linkedin, external: true },
    {
      label: lang === 'ar' ? 'YouTube · Fourth Wall' : 'YouTube · Fourth Wall',
      href: profile.youtubeUrl || AHMED_CONFIG.socials.youtube,
      icon: Youtube,
      external: true,
    },
  ];

  return (
    <section
      ref={heroFieldRef}
      id="overview"
      className="relative px-4 sm:px-6 lg:px-8 pt-[76px] pb-12 sm:pt-24 sm:pb-16 overflow-x-clip w-full"
    >
      {/* Ambient Radial Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 inset-x-0 h-[520px] opacity-65 dark:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 0%, rgba(2,132,255,0.14), rgba(56,189,248,0.04) 55%, transparent 80%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto w-full space-y-6 sm:space-y-8 relative z-10">
        {/* BAND 1: Wide Editorial Identity Card with Prominent GitHub Portrait & Typewriter Work Badge */}
        <motion.div
          variants={containerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate={entryReady ? 'visible' : 'hidden'}
          className="card-shimmer relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-white/[0.1] bg-white/95 dark:bg-[#0f1117]/88 backdrop-blur-xl p-5 sm:p-8 lg:p-11 shadow-xl shadow-slate-900/[0.04] dark:shadow-black/35 flex flex-col gap-6 sm:gap-7"
        >
          {/* Top Availability & Typewriter Engagement Mode Strip */}
          <motion.div
            variants={itemVariants}
            className="w-full flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-slate-200/80 dark:border-white/[0.08]"
          >
            <div
              className="inline-flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs sm:text-[13px]"
              aria-label={
                lang === 'ar'
                  ? 'متاح لفرص العمل: دوام كامل، عمل حر، عن بعد، دوام جزئي، نظام هجين، مقر الشركة'
                  : 'Open to Work: Full-time, Freelance, Remote, Part-time, Hybrid, On-site'
              }
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/14 border border-emerald-500/30 font-bold text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                <Briefcase size={13} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{availabilityText}</span>
              </span>

              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700 font-bold">
                ·
              </span>

              <span
                aria-hidden="true"
                className="inline-flex items-center min-h-[28px] px-3 py-1 rounded-full bg-[#0284ff]/8 dark:bg-[#0284ff]/14 border border-[#0284ff]/25 font-mono text-xs sm:text-[13px] font-bold text-[#0369a1] dark:text-[#38bdf8] whitespace-nowrap"
              >
                <span className="min-w-[9ch] sm:min-w-[11ch] inline-block">
                  {typedText}
                  <span
                    className={`inline-block w-[2px] h-[1.05em] align-[-0.18em] ms-0.5 bg-[#0284ff] dark:bg-[#38bdf8] ${
                      prefersReducedMotion ? 'opacity-0' : 'animate-pulse'
                    }`}
                  />
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-slate-600 dark:text-[#94a3b8]">
              <span>{AHMED_CONFIG.location[lang]}</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-[#0369a1] dark:text-[#38bdf8] font-semibold">
                Flutter · Supabase · AI
              </span>
            </div>
          </motion.div>

          {/* Main Balanced Portrait + Editorial Intro Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            {/* Prominent GitHub Portrait Container */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-4 lg:col-span-3 flex justify-center md:justify-start"
            >
              <div className="relative group">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[30px] bg-gradient-to-br from-[#0284ff]/25 via-[#38bdf8]/15 to-emerald-400/20 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-[26px] overflow-hidden p-[3px] bg-gradient-to-br from-[#0284ff] via-[#38bdf8] to-emerald-400 shadow-2xl shadow-[#0284ff]/15">
                  <div className="w-full h-full rounded-[23px] overflow-hidden bg-slate-100 dark:bg-[#141824]">
                    <ImageWithSkeleton
                      src={portraitSrc}
                      alt={displayName}
                      loading="eager"
                      fetchPriority="high"
                      onLoadError={() => {
                        if (!avatarFailedRemote && (profile.avatarLocalUrl || AHMED_CONFIG.avatarLocal)) {
                          setAvatarFailedRemote(true);
                        }
                      }}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Headline, Specialty & Action Controls */}
            <div className="md:col-span-8 lg:col-span-9 space-y-4 sm:space-y-5 min-w-0">
              <motion.div variants={itemVariants} className="space-y-2 text-center md:text-start">
                <span
                  className={`inline-block font-meet-accent font-bold leading-snug tracking-tight gradient-text ${
                    lang === 'ar' ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
                  }`}
                >
                  {t.hero.thisIs}
                </span>

                <div className="flex items-center justify-center md:justify-start flex-wrap gap-3 sm:gap-4 min-w-0">
                  <h1 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold tracking-tight leading-[1.04] text-slate-900 dark:text-[#f1f5f9] [text-wrap:balance] min-w-0">
                    {displayName}
                  </h1>
                  <span className="inline-flex shrink-0 overflow-visible items-center">
                    <BrandLogoMark
                      floatingInk={true}
                      fieldRef={heroFieldRef}
                      sizeClassName="w-10 h-10 sm:w-12 sm:h-12"
                      alt="Ahmed El-Bialy Brand Emblem"
                    />
                  </span>
                </div>

                <h2 className="font-display text-lg sm:text-2xl lg:text-[26px] font-bold tracking-[-0.015em] text-[#0369a1] dark:text-[#38bdf8] [text-wrap:balance]">
                  {t.hero.headlineRole}
                </h2>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="space-y-3 text-center md:text-start max-w-3xl mx-auto md:mx-0"
              >
                <p className="text-[15px] sm:text-[17px] font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                  {t.hero.tagline}{' '}
                  <span className="text-slate-600 dark:text-[#94a3b8]">
                    · {t.hero.subAvailability}
                  </span>
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200">
                  <span className="font-semibold text-slate-900 dark:text-[#f1f5f9]">
                    {t.hero.specializedIn}:
                  </span>
                  <span className="relative inline-flex items-center overflow-hidden min-h-[26px] px-3 py-0.5 rounded-lg bg-[#0284ff]/8 dark:bg-[#0284ff]/14 border border-[#0284ff]/20">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${lang}-${currentRotatingWord}`}
                        initial={prefersReducedMotion ? false : { y: 8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { y: -8, opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="font-bold text-[#0369a1] dark:text-[#38bdf8] text-xs sm:text-[13px]"
                      >
                        {currentRotatingWord}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-600 dark:text-[#94a3b8] leading-relaxed">
                  {t.hero.bio}
                </p>
              </motion.div>

              {/* Calm Primary CTA Action Strip */}
              <motion.div variants={itemVariants} className="pt-1">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center md:justify-start gap-2.5 sm:gap-3">
                  <MagneticButton
                    onClick={onExploreProjects}
                    strength={0.07}
                    className="btn-kinetic group px-5 py-2.5 rounded-xl bg-[#0284ff] hover:bg-[#0070e0] text-white font-semibold text-[13px] sm:text-sm border border-[#0284ff] cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 shadow-md shadow-[#0284ff]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <span className="truncate">{t.hero.exploreApps}</span>
                    <ArrowRight
                      size={15}
                      className={
                        dir === 'rtl'
                          ? 'rotate-180 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5'
                          : 'shrink-0 transition-transform duration-150 group-hover:translate-x-0.5'
                      }
                    />
                  </MagneticButton>

                  <MagneticButton
                    onClick={() => (onOpenContact ? onOpenContact() : onOpenResume())}
                    strength={0.07}
                    className="btn-kinetic group px-4 py-2.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-900 dark:text-[#f1f5f9] hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 font-semibold text-[13px] sm:text-sm cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <Briefcase
                      size={15}
                      className="text-[#0369a1] dark:text-[#38bdf8] shrink-0 transition-transform duration-150 group-hover:scale-105"
                    />
                    <span className="truncate">{t.hero.hireMe}</span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={() =>
                      onOpenBooking ? onOpenBooking() : onOpenContact ? onOpenContact() : undefined
                    }
                    strength={0.07}
                    className="btn-kinetic group px-4 py-2.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-900 dark:text-[#f1f5f9] hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 font-semibold text-[13px] sm:text-sm cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <Video
                      size={15}
                      className="text-[#0369a1] dark:text-[#38bdf8] shrink-0 transition-transform duration-150 group-hover:scale-105"
                    />
                    <span className="truncate">{t.hero.startProject}</span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={onOpenResume}
                    title={t.hero.downloadCv}
                    aria-label={t.hero.downloadCv}
                    strength={0.07}
                    className="btn-kinetic group px-4 py-2.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-900 dark:text-[#f1f5f9] hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 font-semibold text-[13px] sm:text-sm cursor-pointer min-h-[46px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8fafc] dark:focus-visible:ring-offset-[#08090d]"
                  >
                    <Download
                      size={15}
                      className="text-[#0369a1] dark:text-[#38bdf8] shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
                    />
                    <span className="truncate">
                      {lang === 'ar' ? 'السيرة الذاتية' : t.hero.resumeCv}
                    </span>
                  </MagneticButton>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Direct Contact & Verified Social Strip */}
          <motion.div
            variants={itemVariants}
            className="w-full pt-4 sm:pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-2.5"
          >
            <a
              href={AHMED_CONFIG.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-emerald-500/8 dark:bg-emerald-500/12 hover:bg-emerald-500/16 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:border-emerald-500/50 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <WhatsAppLogo
                size={13}
                className="shrink-0 text-emerald-600 dark:text-emerald-400 transition-transform duration-150 group-hover:scale-105"
              />
              <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
            </a>

            {channelLinks.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className="group inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
                >
                  <Icon
                    size={13}
                    className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
                  />
                  <span>{ch.label}</span>
                </a>
              );
            })}

            <a
              href={profile.tiktokUrl || AHMED_CONFIG.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              title="TikTok · @4thwallhq"
              aria-label="TikTok · @4thwallhq"
              className="group inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
            >
              <TikTokLogo
                size={12}
                className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
              />
              <span>TikTok</span>
            </a>

            <a
              href={profile.instagramUrl || AHMED_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram · @4thwallhq"
              aria-label="Instagram · @4thwallhq"
              className="group inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
            >
              <InstagramLogo
                size={13}
                className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
              />
              <span>Instagram</span>
            </a>

            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Facebook"
                className="group inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141925] hover:bg-[#0284ff]/[0.06] dark:hover:bg-[#0284ff]/[0.1] text-slate-800 dark:text-slate-200 hover:text-[#0369a1] dark:hover:text-[#38bdf8] border border-slate-200 dark:border-white/12 hover:border-[#0284ff]/45 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]"
              >
                <FacebookLogo
                  size={13}
                  className="shrink-0 text-[#0369a1] dark:text-[#38bdf8] transition-transform duration-150 group-hover:scale-105"
                />
                <span>Facebook</span>
              </a>
            )}
          </motion.div>
        </motion.div>

        {/* BAND 2: Full-Width Interactive Revio & Multi-App Showcase Stage Below Hero */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={entryReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.46, delay: 0.12, ease: EASE_EDITORIAL }}
        >
          <HeroShowcaseErrorBoundary
            lang={lang}
            onExploreProjects={onExploreProjects}
            onRetry={onRetryStoreSync}
          >
            <RevioShowcaseStage
              isDark={isDark}
              onInspectRevio={onInspectRevio}
              onInspectProject={onInspectProject}
              isStoreFallback={Boolean(isStoreFallback || isPlayStatsError)}
              onRetryStoreSync={onRetryStoreSync}
            />
          </HeroShowcaseErrorBoundary>
        </motion.div>

        {/* BAND 3: Full-Width 4-Tile Bento Proof Metric Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {kpis.map((kpi, idx) => {
            const KpiIcon = kpi.icon;
            const cardBody = (
              <div className="surface-card card-shimmer group overflow-hidden w-full h-full p-5 sm:p-6 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 active:scale-[0.985] flex flex-col justify-between gap-3.5 transition-all duration-200">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${kpi.iconClass}`}
                  >
                    <KpiIcon size={17} />
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {kpi.sourceLabel}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                    <span
                      className={`font-display text-2xl sm:text-[32px] font-extrabold tabular-nums tracking-tight leading-none ${kpi.accentClass}`}
                    >
                      <CountUpMetric
                        value={kpi.value}
                        trigger={entryReady}
                        reducedMotion={Boolean(prefersReducedMotion)}
                      />
                    </span>
                    <span className="font-display text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                      {kpi.suffix}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#94a3b8] mt-1.5 leading-relaxed">
                    {kpi.label}
                  </p>
                </div>
              </div>
            );

            return (
              <motion.div
                key={kpi.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={entryReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : 0.18 + idx * 0.05,
                  ease: EASE_EDITORIAL,
                }}
                className="flex"
              >
                {kpi.href ? (
                  <a
                    href={kpi.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] rounded-2xl"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={kpi.onClick}
                    className="flex w-full text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff] rounded-2xl"
                  >
                    {cardBody}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
