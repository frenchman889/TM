import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { X, CheckCircle, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeModal, setActiveModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    actionText: string;
  }>({
    isOpen: false,
    title: '',
    description: '',
    actionText: '',
  });

  const handleOpenModal = (type: string) => {
    switch (type) {
      case 'Explore Players': {
        const galleryEl = document.getElementById('gallery');
        if (galleryEl) {
          galleryEl.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      }
      case 'Join':
      case 'Join TM Football Academy':
        setActiveModal({
          isOpen: true,
          title: 'Join TM Football Academy',
          description:
            'Choose your registration pathway as a Young Player, Accredited Scout, or Football Club Representative, or contact us at tmfootballacademy26@gmail.com.',
          actionText: 'Understood',
        });
        break;
      case 'Login':
        setActiveModal({
          isOpen: true,
          title: 'Member Login',
          description:
            'Access your player dashboard, scouting evaluations, or club recruitment portal.',
          actionText: 'Close',
        });
        break;
      default:
        setActiveModal({
          isOpen: true,
          title: type,
          description: 'TM Football Academy connects talent, scouts, and football clubs.',
          actionText: 'Close',
        });
    }
  };

  const closeModal = () => {
    setActiveModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-neutral-950">
      {/* 1. Top Navigation Bar */}
      <Navbar onActionClick={handleOpenModal} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* 2. Hero Section */}
        <Hero
          onExplorePlayers={() => handleOpenModal('Explore Players')}
          onJoin={() => handleOpenModal('Join TM Football Academy')}
        />

        {/* 3. Features Section */}
        <Features />

        {/* 4. Academy Photo Gallery Section */}
        <GallerySection />

        {/* 5. Locations & Contact Section */}
        <ContactSection />
      </main>

      {/* 6. Footer */}
      <Footer />

      {/* Interactive Modal for user actions without external dependencies */}
      {activeModal.isOpen && (
        <div
          id="action-dialog"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
            <button
              id="dialog-close-btn"
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white rounded-lg p-1.5 hover:bg-neutral-800"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                {activeModal.title}
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-neutral-300">
              {activeModal.description}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                id="dialog-action-btn"
                type="button"
                onClick={closeModal}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-emerald-400 transition-colors"
              >
                <span>{activeModal.actionText}</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
