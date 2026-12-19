import { PlayCircle, ExternalLink } from 'lucide-react';
import type { MatchVideo } from '../types';

const matchVideos: MatchVideo[] = [
  {
    id: 'superstar-vs-tm-2026',
    youtubeId: 'wnwwWpmTDPk',
    url: 'https://youtu.be/wnwwWpmTDPk?si=jWzXOVakvlvyQ0_S',
    title: 'Superstar vs TM Football Academy',
    matchTag: 'Superstar Scouting Tournament 2026',
    channel: 'Superstar Football Academy',
    description:
      'Full match scouting footage featuring TM Football Academy against Superstar Football Academy at the 2026 Scouting Tournament.',
  },
  {
    id: 'tm-vs-solo-wanders-day2',
    youtubeId: '_a5WXYei25k',
    url: 'https://youtu.be/_a5WXYei25k?si=jdNT8GJe3XY0qJW_',
    title: 'TM Academy vs Solo Wanders (Day 2)',
    matchTag: 'Superstar Scouting 2026 • Day 2',
    channel: 'Superstar Football Academy',
    description:
      'Day 2 tournament showcase featuring TM Football Academy in action against Solo Wanders for attending scouts and clubs.',
  },
];

export function VideoHighlightsSection() {
  return (
    <section
      id="videos"
      className="relative bg-neutral-900/50 py-20 lg:py-28 border-b border-neutral-800/80 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 mb-5">
            <PlayCircle className="h-3.5 w-3.5" />
            <span>Match Footage &amp; Scouting Videos</span>
          </div>
          <h2
            id="videos-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Watch TM Football Academy in Action
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400">
            Stream full tournament matches and player evaluation footage directly on the site or open on YouTube.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {matchVideos.map((video) => (
            <article
              key={video.id}
              id={`video-card-${video.id}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950/90 shadow-xl transition-colors hover:border-emerald-500/40"
            >
              <div className="relative aspect-video w-full bg-neutral-900">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex flex-col flex-grow justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                      {video.matchTag}
                    </span>
                    <span className="text-xs text-neutral-400">{video.channel}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {video.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-800/80 flex items-center justify-between gap-4">
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-400 transition-colors hover:bg-emerald-500 hover:text-neutral-950"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
