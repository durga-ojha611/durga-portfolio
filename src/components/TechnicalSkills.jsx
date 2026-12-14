import { useId, useMemo, useRef, useState } from 'react';
import { technicalSkills } from '../data/portfolioData';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Container,
  Cpu,
  Database,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const ALL_TAB_ID = 'all';

const CATEGORY_META = {
  'Languages & Frontend': {
    Icon: Code2,
    shortLabel: 'Frontend',
    tagline: 'SSR interfaces, component architecture & responsive UI systems',
    accentTag: 'Client & UI',
  },
  'Backend & Databases': {
    Icon: Database,
    shortLabel: 'Backend',
    tagline: 'Scalable APIs, caching layers & relational/NoSQL data modeling',
    accentTag: 'Server & Data',
  },
  'AI & ML Integration': {
    Icon: Sparkles,
    shortLabel: 'AI & ML',
    tagline: 'Embeddings, semantic retrieval & client-side ML inference',
    accentTag: 'Applied AI',
  },
  'Tools & Deployment': {
    Icon: Container,
    shortLabel: 'DevOps',
    tagline: 'Containerized runtimes, automated pipelines & edge hosting',
    accentTag: 'Infrastructure',
  },
  'Security & Auth': {
    Icon: ShieldCheck,
    shortLabel: 'Security',
    tagline: 'Stateless session flows, identity providers & hardened endpoints',
    accentTag: 'Auth & Safety',
  },
  'Problem Solving': {
    Icon: Cpu,
    shortLabel: 'CS Core',
    tagline: 'Algorithmic rigor, distributed trade-offs & Web Vitals tuning',
    accentTag: 'Engineering',
  },
};

const DEFAULT_META = {
  Icon: Layers,
  shortLabel: 'Stack',
  tagline: 'Production engineering tools and frameworks',
  accentTag: 'Domain',
};

const getCategoryMeta = (title) => CATEGORY_META[title] || DEFAULT_META;

const getProficiencyTier = (level) => {
  if (level >= 90) return 'Core';
  if (level >= 82) return 'Advanced';
  return 'Proficient';
};

const getAverageLevel = (skills) => {
  if (!skills.length) return 0;
  const total = skills.reduce((sum, skill) => sum + (skill.level || 0), 0);
  return Math.round(total / skills.length);
};

const SkillMeterRow = ({ skill, index, prefersReducedMotion, expanded = false }) => {
  const level = skill.level ?? 80;
  const tier = getProficiencyTier(level);

  return (
    <div
      className={`group/skill rounded-xl border border-white/[0.06] bg-white/[0.02] transition-colors duration-300 hover:border-[#700215]/70 hover:bg-[#700215]/[0.1] ${
        expanded ? 'p-4 md:p-5' : 'px-3.5 py-2.5'
      }`}
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-red-500/80 group-hover/skill:bg-red-400 group-hover/skill:scale-125 transition-transform duration-300 shrink-0"
          />
          <span
            className={`font-bold text-zinc-100 group-hover/skill:text-white truncate transition-colors ${
              expanded ? 'text-base' : 'text-sm'
            }`}
          >
            {skill.name}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {expanded && (
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/[0.05] text-zinc-300 border border-white/[0.08]">
              {tier}
            </span>
          )}
          <span className="font-mono text-xs font-semibold text-zinc-400 group-hover/skill:text-red-300 transition-colors tabular-nums">
            {level}%
          </span>
        </div>
      </div>

      {/* Compositor-only scaleX bar animation */}
      <div
        className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency ${level} percent`}
      >
        <motion.div
          initial={prefersReducedMotion ? { scaleX: level / 100 } : { scaleX: 0 }}
          whileInView={{ scaleX: level / 100 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.65, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }
          }
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#700215] via-red-600 to-rose-400"
        />
      </div>
    </div>
  );
};

const DomainBentoCard = ({ category, index, onFocusDomain, prefersReducedMotion }) => {
  const cardRef = useRef(null);
  const { Icon, tagline, accentTag } = getCategoryMeta(category.title);
  const avgLevel = getAverageLevel(category.skills);
  const orderNumber = String(index + 1).padStart(2, '0');

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }
      }
      className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-[#131316] to-[#09090b] p-6 md:p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#700215]/80 hover:shadow-[0_24px_50px_-18px_rgba(112,2,21,0.5)] overflow-hidden min-w-0"
    >
      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgba(190, 18, 60, 0.16), transparent 60%)',
        }}
      />

      {/* Top specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Card top bar */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#700215]/15 border border-[#700215]/40 flex items-center justify-center text-red-400 group-hover:bg-[#700215]/30 group-hover:border-red-500/50 group-hover:text-red-300 transition-colors duration-300 shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-red-300/90 mb-0.5">
                {accentTag}
              </span>
              <h3 className="text-lg md:text-xl font-black text-white tracking-tight leading-snug">
                {category.title}
              </h3>
            </div>
          </div>

          <span className="font-mono text-xs font-bold text-zinc-500 group-hover:text-red-300/80 transition-colors shrink-0">
            /{orderNumber}
          </span>
        </div>

        <p className="text-sm text-zinc-400 leading-relaxed mb-5">{tagline}</p>

        {/* Skill proficiency rows */}
        <div className="flex flex-col gap-2.5 mb-6">
          {category.skills.map((skill, skillIdx) => (
            <SkillMeterRow
              key={skill.name}
              skill={skill}
              index={skillIdx}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Footer metadata + drill-down action */}
        <div className="mt-auto pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
            <span className="font-mono text-zinc-200 font-bold">{category.skills.length}</span>
            <span>tools</span>
            <span aria-hidden="true" className="text-zinc-600">
              •
            </span>
            <span>Avg</span>
            <span className="font-mono text-red-300 font-bold">{avgLevel}%</span>
          </div>

          <button
            type="button"
            onClick={() => onFocusDomain(category.title)}
            className="inline-flex items-center gap-1 text-xs font-bold text-zinc-200 hover:text-white px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-[#700215]/70 border border-white/10 hover:border-red-500/40 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 cursor-pointer"
          >
            Focus
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

const FocusedDomainView = ({ category, onReset, prefersReducedMotion }) => {
  const { Icon, tagline, accentTag } = getCategoryMeta(category.title);
  const avgLevel = getAverageLevel(category.skills);

  return (
    <div className="rounded-3xl border border-[#700215]/50 bg-gradient-to-b from-[#151114] to-[#09090b] p-6 md:p-10 shadow-[0_24px_60px_-20px_rgba(112,2,21,0.45)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-8 border-b border-white/10">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#700215]/25 border border-red-500/40 flex items-center justify-center text-red-300 shrink-0">
            <Icon className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-red-300 mb-1">
              {accentTag} • Focused Domain
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              {category.title}
            </h3>
            <p className="text-sm md:text-base text-zinc-300 mt-1.5 max-w-2xl">{tagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-zinc-300">
            Avg Mastery: <span className="text-white font-bold">{avgLevel}%</span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Domains
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {category.skills.map((skill, idx) => (
          <SkillMeterRow
            key={skill.name}
            skill={skill}
            index={idx}
            prefersReducedMotion={prefersReducedMotion}
            expanded
          />
        ))}
      </div>
    </div>
  );
};

const StackMarquee = ({ skills, prefersReducedMotion }) => {
  const [isPaused, setIsPaused] = useState(false);
  const isPlaying = !prefersReducedMotion && !isPaused;
  const duplicatedSkills = useMemo(() => [...skills, ...skills], [skills]);

  return (
    <div className="mt-12 md:mt-14">
      <div className="flex items-center justify-between gap-4 mb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
          Full Stack Inventory ({skills.length} Technologies)
        </p>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Play technology ticker' : 'Pause technology ticker'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10 text-xs font-semibold text-zinc-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                Play
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                Pause
              </>
            )}
          </button>
        )}
      </div>

      <div
        className="tech-marquee-container relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0e]/90 py-3.5"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        {prefersReducedMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-2.5 px-4">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-zinc-200"
              >
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-red-500" />
                {skill.name}
              </span>
            ))}
          </div>
        ) : (
          <div
            className="tech-marquee-track"
            data-playing={isPlaying ? 'true' : 'false'}
          >
            {duplicatedSkills.map((skill, idx) => (
              <div
                key={`${skill.name}-${idx}`}
                aria-hidden={idx >= skills.length}
                className="inline-flex items-center gap-3 px-4 shrink-0"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-zinc-200 whitespace-nowrap">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const TechnicalSkills = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState(ALL_TAB_ID);
  const tabRefs = useRef([]);
  const baseId = useId();

  const categories = technicalSkills.categories;

  const allSkills = useMemo(
    () => categories.flatMap((category) => category.skills),
    [categories]
  );

  const tabs = useMemo(
    () => [
      { id: ALL_TAB_ID, label: 'All Stack', count: allSkills.length, Icon: Layers },
      ...categories.map((cat) => {
        const meta = getCategoryMeta(cat.title);
        return {
          id: cat.title,
          label: meta.shortLabel,
          fullTitle: cat.title,
          count: cat.skills.length,
          Icon: meta.Icon,
        };
      }),
    ],
    [categories, allSkills.length]
  );

  const selectedCategoryObj = useMemo(
    () => categories.find((cat) => cat.title === activeCategory) || null,
    [categories, activeCategory]
  );

  const selectTab = (tabId, index) => {
    setActiveCategory(tabId);
    const btn = tabRefs.current[index];
    if (btn) {
      btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const targetTab = tabs[nextIndex];
      selectTab(targetTab.id, nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const getTabDomId = (id) =>
    `${baseId}-tab-${id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const activeTabDomId = getTabDomId(activeCategory);

  return (
    <section
      id="skills"
      className="relative bg-[#050505] py-24 md:py-32 px-6 md:px-12 overflow-x-clip font-sans"
    >
      {/* Subtle top hairline separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#700215]/70 to-transparent"
      />

      {/* Engineering grid backdrop with radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 35%, transparent 100%)',
        }}
      />

      {/* Ambient crimson depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#700215]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 w-[480px] h-[480px] rounded-full bg-red-900/15 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header + Metrics */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 border border-[#700215]/50 rounded-full px-4 py-1.5 text-xs text-red-300 font-bold mb-6 shadow-[0_0_24px_rgba(112,2,21,0.3)] bg-[#700215]/15 backdrop-blur-md tracking-widest uppercase">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]"
              />
              Technical Arsenal
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] mb-4">
              Technologies I{' '}
              <span className="bg-gradient-to-r from-red-400 via-rose-300 to-white bg-clip-text text-transparent">
                work with
              </span>
            </h2>

            <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
              Full-stack MERN &amp; Next.js architecture paired with applied AI integration,
              hardened authentication, and production cloud pipelines.
            </p>
          </div>

          {/* Summary Stat Pills */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
            <div className="rounded-2xl border border-white/10 bg-[#101013]/90 px-4 py-3.5 text-center sm:text-left">
              <div className="text-2xl md:text-3xl font-black text-white tabular-nums">
                {categories.length}
              </div>
              <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mt-0.5">
                Domains
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#101013]/90 px-4 py-3.5 text-center sm:text-left">
              <div className="text-2xl md:text-3xl font-black text-red-400 tabular-nums">
                {allSkills.length}
              </div>
              <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mt-0.5">
                Technologies
              </div>
            </div>
            <div className="rounded-2xl border border-[#700215]/50 bg-[#700215]/15 px-4 py-3.5 text-center sm:text-left">
              <div className="text-2xl md:text-3xl font-black text-white">MERN</div>
              <div className="text-xs font-semibold text-red-200 uppercase tracking-wider mt-0.5">
                + Next.js &amp; AI
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Domain Filter Tablist */}
        <div
          role="tablist"
          aria-label="Technology domains"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2 mb-8 border-b border-white/10"
        >
          {tabs.map((tab, index) => {
            const isSelected = activeCategory === tab.id;
            const TabIcon = tab.Icon;

            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={getTabDomId(tab.id)}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(tab.id, index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 cursor-pointer ${
                  isSelected
                    ? 'bg-[#700215]/30 text-white border border-[#700215]/70'
                    : 'bg-white/[0.03] text-zinc-300 hover:text-white hover:bg-white/[0.08] border border-white/[0.07]'
                }`}
              >
                <TabIcon
                  className={`w-4 h-4 ${isSelected ? 'text-red-400' : 'text-zinc-400'}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md tabular-nums ${
                    isSelected
                      ? 'bg-red-500/25 text-red-200'
                      : 'bg-white/[0.06] text-zinc-400'
                  }`}
                >
                  {tab.count}
                </span>

                {/* Non-color active underline indicator */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[9px] h-0.5 rounded-full bg-red-500"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Domain Panel */}
        <div role="tabpanel" aria-labelledby={activeTabDomId}>
          <AnimatePresence mode="wait">
            {selectedCategoryObj ? (
              <motion.div
                key={selectedCategoryObj.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
              >
                <FocusedDomainView
                  category={selectedCategoryObj}
                  onReset={() => setActiveCategory(ALL_TAB_ID)}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </motion.div>
            ) : (
              <motion.div
                key={ALL_TAB_ID}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {categories.map((category, index) => (
                  <DomainBentoCard
                    key={category.title}
                    category={category}
                    index={index}
                    onFocusDomain={(title) => setActiveCategory(title)}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Production Stack Marquee with accessible pause/play */}
        <StackMarquee skills={allSkills} prefersReducedMotion={prefersReducedMotion} />
      </div>
    </section>
  );
};

export default TechnicalSkills;
