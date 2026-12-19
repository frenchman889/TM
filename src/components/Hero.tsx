import { Users, FileSearch, Building2, Sparkles, ArrowRight } from 'lucide-react';

interface HeroProps {
  onExplorePlayers: () => void;
  onJoin: () => void;
}

export function Hero({ onExplorePlayers, onJoin }: HeroProps) {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden bg-neutral-950 pt-16 pb-20 md:pt-24 md:pb-28 lg:pt-32 lg:pb-36"
    >
      {/* Subtle pitch grid / tactical ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Academy Crest */}
        <div className="mb-6 flex justify-center">
          <img
            src="/images/tm-logo.jpg"
            alt="TM Football Academy Official Logo"
            className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover shadow-2xl shadow-emerald-950/60 ring-1 ring-emerald-500/40"
          />
        </div>

        {/* Platform Purpose Tag */}
        <div
          id="hero-tag"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span>TM Football Academy • Kaduna State</span>
        </div>

        {/* Primary Headline */}
        <h1
          id="hero-headline"
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1]"
        >
          Discover the Next Generation of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
            Football Talent
          </span>
        </h1>

        {/* Supporting Text */}
        <p
          id="hero-supporting-text"
          className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-neutral-300 font-normal leading-relaxed"
        >
          TM Football Academy connects ambitious young players with scouts and football clubs through professional player profiles and scouting reports.
        </p>

        {/* Call to Action Buttons */}
        <div
          id="hero-cta-group"
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            id="hero-explore-players-btn"
            type="button"
            onClick={onExplorePlayers}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-base font-semibold text-neutral-950 transition-all hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span>Explore Players</span>
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </button>

          <button
            id="hero-join-btn"
            type="button"
            onClick={onJoin}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900/90 px-7 py-3.5 text-base font-semibold text-neutral-100 transition-all hover:bg-neutral-800 hover:border-neutral-600 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Join TM Football Academy
          </button>
        </div>

        {/* Target Audience Badges */}
        <div id="hero-target-audiences" className="mt-14 pt-8 border-t border-neutral-900 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-400">
          <span className="text-xs uppercase tracking-wider text-neutral-500 font-semibold w-full sm:w-auto">
            Built for:
          </span>
          <div className="flex items-center gap-2 bg-neutral-900/60 border border-neutral-800/80 px-3.5 py-1.5 rounded-lg text-neutral-200">
            <Users className="h-4 w-4 text-emerald-400" />
            <span>Young Football Players</span>
          </div>
          <div className="flex items-center gap-2 bg-neutral-900/60 border border-neutral-800/80 px-3.5 py-1.5 rounded-lg text-neutral-200">
            <FileSearch className="h-4 w-4 text-emerald-400" />
            <span>Football Scouts</span>
          </div>
          <div className="flex items-center gap-2 bg-neutral-900/60 border border-neutral-800/80 px-3.5 py-1.5 rounded-lg text-neutral-200">
            <Building2 className="h-4 w-4 text-emerald-400" />
            <span>Football Clubs</span>
          </div>
        </div>

        {/* Featured Academy Visual Showcase */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
          <a
            href="#gallery"
            className="group relative md:col-span-7 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/academy/academy-pitch-banner.jpg"
                alt="TM Football Academy Kaduna — Open Prison Pitch"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 mb-1.5">
                  Home Ground • Barnawa, Kaduna
                </span>
                <p className="text-sm sm:text-base font-bold text-white">
                  TM Football Academy — Nurturing Excellence
                </p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                View Gallery &rarr;
              </span>
            </div>
          </a>

          <a
            href="#gallery"
            className="group relative md:col-span-5 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl"
          >
            <div className="aspect-[16/9] md:aspect-auto md:h-full w-full overflow-hidden">
              <img
                src="/images/academy/squad-emerald-kaduna.jpg"
                alt="TM Football Academy First Team Squad in Emerald Kits"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 mb-1.5">
                First Team &amp; Scouting Squad
              </span>
              <p className="text-sm sm:text-base font-bold text-white">
                16 Verified Academy &amp; Tournament Photos
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
