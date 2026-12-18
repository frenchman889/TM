import { UserCheck, FileText, Search } from 'lucide-react';
import type { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    id: 'player-profiles',
    title: 'Player Profiles',
    subtitle: 'Comprehensive Athletic Portfolios',
    description:
      'Standardized, detailed player profiles highlighting key positions, physical attributes, match video links, and playing history designed specifically for scout evaluation.',
    iconName: 'UserCheck',
    highlights: [
      'Verified player bios & match footage',
      'Tactical attributes & position metrics',
      'Direct visibility to accredited scouts',
    ],
  },
  {
    id: 'scouting-reports',
    title: 'Scouting Reports',
    subtitle: 'Professional Technical Analysis',
    description:
      'Structured technical assessments and performance breakdowns compiled by experienced scouts to evaluate match readiness, tactical discipline, and growth potential.',
    iconName: 'FileText',
    highlights: [
      'In-depth tactical & technical breakdowns',
      'Standardized grading benchmarks',
      'Actionable development feedback',
    ],
  },
  {
    id: 'talent-discovery',
    title: 'Talent Discovery',
    subtitle: 'Direct Bridge to Clubs & Academies',
    description:
      'A dedicated platform enabling football clubs and academies to discover unrepresented or rising grassroots talent matching their squad requirements and age groups.',
    iconName: 'Search',
    highlights: [
      'Targeted search by position & age bracket',
      'Streamlined communication with prospects',
      'Transparent pathways into club academies',
    ],
  },
];

export function Features() {
  return (
    <section
      id="features-section"
      className="relative bg-neutral-900/60 py-20 lg:py-28 border-y border-neutral-800/80 scroll-mt-20"
    >
      <span id="scouts" className="sr-only scroll-mt-24" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Built for Modern Football Recruitment
          </h2>
          <p
            id="features-subheading"
            className="mt-4 text-base sm:text-lg text-neutral-400"
          >
            Everything players, scouts, and football clubs need to connect and accelerate talent progression.
          </p>
        </div>

        {/* 3 Features Grid */}
        <div
          id="features-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-8"
        >
          {features.map((feature) => {
            const Icon =
              feature.iconName === 'UserCheck'
                ? UserCheck
                : feature.iconName === 'FileText'
                ? FileText
                : Search;

            return (
              <div
                key={feature.id}
                id={`feature-card-${feature.id}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-950/80 p-8 transition-all duration-200 hover:border-emerald-500/40 hover:bg-neutral-950"
              >
                <div>
                  {/* Icon Header */}
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 transition-colors group-hover:bg-emerald-500 group-hover:text-neutral-950">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Feature Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    {feature.subtitle}
                  </p>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                    {feature.description}
                  </p>
                </div>

                {/* Key Bullet Highlights */}
                <ul className="mt-8 space-y-2.5 border-t border-neutral-800/80 pt-6">
                  {feature.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-xs text-neutral-300 font-medium"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
