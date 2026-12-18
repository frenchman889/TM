import { useEffect, useMemo, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, ImagePlus, Maximize2, Trash2, X } from 'lucide-react';
import { academyPhotos } from '../data/academyPhotos';
import { PhotoUploadModal } from './PhotoUploadModal';
import type { AcademyPhoto, GalleryCategory } from '../types';

const STORAGE_KEY = 'tm_academy_uploaded_photos_v1';

const categories: GalleryCategory[] = [
  'All',
  'Academy & Pitch',
  'Squads & Tournaments',
  'Scouting & Players',
  'Leadership',
];

function loadSavedPhotos(): AcademyPhoto[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [uploadedPhotos, setUploadedPhotos] = useState<AcademyPhoto[]>(() => loadSavedPhotos());
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allPhotos = useMemo(
    () => [...uploadedPhotos, ...academyPhotos],
    [uploadedPhotos]
  );

  const filteredPhotos: AcademyPhoto[] =
    selectedCategory === 'All'
      ? allPhotos
      : allPhotos.filter((photo) => photo.category === selectedCategory);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const getCategoryCount = (cat: GalleryCategory) =>
    cat === 'All'
      ? allPhotos.length
      : allPhotos.filter((p) => p.category === cat).length;

  const handleUploadPhoto = (photo: AcademyPhoto) => {
    setUploadedPhotos((prev) => {
      const next = [photo, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors gracefully
      }
      return next;
    });
    setSelectedCategory('All');
    setLightboxIndex(null);
  };

  const handleDeleteUploaded = (id: string) => {
    setUploadedPhotos((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="relative bg-neutral-950 py-20 lg:py-28 border-b border-neutral-800/80 scroll-mt-20"
    >
      {/* Anchor targets for navigation links */}
      <span id="players" className="sr-only scroll-mt-24" aria-hidden="true" />
      <span id="about" className="sr-only scroll-mt-24" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 mb-5">
            <Camera className="h-3.5 w-3.5" />
            <span>Academy Gallery &amp; Field Action</span>
          </div>
          <h2
            id="gallery-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Inside TM Football Academy
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400">
            Real moments from our Kaduna training pitch, scouting tournaments, player evaluations, and visiting club delegations.
          </p>
          <div className="mt-6 flex justify-center">
            <button
              id="open-photo-upload-btn"
              type="button"
              onClick={() => setIsUploadOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-all hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 cursor-pointer"
            >
              <ImagePlus className="h-4 w-4" />
              <span>Upload Photo</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter academy photos by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-neutral-950 shadow-lg shadow-emerald-500/20'
                    : 'border border-neutral-800 bg-neutral-900/70 text-neutral-300 hover:border-emerald-500/40 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? 'bg-neutral-950/20 text-neutral-950'
                      : 'bg-neutral-800 text-neutral-400'
                  }`}
                >
                  {getCategoryCount(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 transition-all duration-200 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/30"
            >
              {photo.isUserUploaded && (
                <button
                  type="button"
                  onClick={() => handleDeleteUploaded(photo.id)}
                  aria-label={`Remove ${photo.title}`}
                  className="absolute top-3 right-12 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950/85 text-red-400 hover:bg-red-500/20 border border-neutral-700/80 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="flex flex-col flex-grow text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      photo.aspect === 'portrait' ? 'object-top' : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <span className="absolute top-3 left-3 rounded-full border border-emerald-400/30 bg-neutral-950/75 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    {photo.category}
                  </span>

                  <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950/70 text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity border border-neutral-700/80">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-col flex-grow justify-between p-5">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {photo.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-400">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          id="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/92 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-neutral-800 bg-neutral-900/95 p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  {activePhoto.category}
                </span>
                <span className="text-xs font-medium text-neutral-400">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-colors cursor-pointer"
                aria-label="Close photo viewer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-neutral-950 border border-neutral-800">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950/80 text-white hover:border-emerald-500 hover:text-emerald-400 transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950/80 text-white hover:border-emerald-500 hover:text-emerald-400 transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-bold text-white">{activePhoto.title}</h3>
              <p className="mt-1 text-sm text-neutral-300">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Photo Upload Modal */}
      <PhotoUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUpload={handleUploadPhoto}
      />
    </section>
  );
}
