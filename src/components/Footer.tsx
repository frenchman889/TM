import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="border-t border-neutral-800 bg-neutral-950 text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/images/tm-logo.jpg"
                alt="TM Football Academy Official Logo"
                className="h-10 w-10 rounded-xl object-cover ring-1 ring-emerald-500/30"
              />
              <div className="flex flex-col">
                <span className="text-base font-bold text-white tracking-tight">
                  TM FOOTBALL
                </span>
                <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">
                  Academy
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Connecting young football players with verified scouts and football clubs through professional player profiles and comprehensive scouting reports.
            </p>
            <div className="mt-5 space-y-2 text-xs text-neutral-400">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neutral-200">Training Ground:</strong> Open Prison Field, Ungwan Sunday Television, Kaduna State
                </span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neutral-200">Admin Office:</strong> No. 1 Post Office Road, High Cost, Barnawa Narayi, Kaduna State
                </span>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#players" className="hover:text-emerald-400 transition-colors">
                  Players
                </a>
              </li>
              <li>
                <a href="#scouts" className="hover:text-emerald-400 transition-colors">
                  Scouts
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-emerald-400 transition-colors">
                  About TM Football Academy
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400 transition-colors">
                  Contact &amp; Locations
                </a>
              </li>
            </ul>
          </div>

          {/* Platform Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">
              Platform
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#features-section" className="hover:text-emerald-400 transition-colors">
                  Player Profiles
                </a>
              </li>
              <li>
                <a href="#features-section" className="hover:text-emerald-400 transition-colors">
                  Scouting Reports
                </a>
              </li>
              <li>
                <a href="#features-section" className="hover:text-emerald-400 transition-colors">
                  Talent Discovery
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-emerald-400 transition-colors">
                  Academy Gallery
                </a>
              </li>
              <li>
                <a href="#videos" className="hover:text-emerald-400 transition-colors">
                  Match Videos
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:tmfootballacademy26@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>tmfootballacademy26@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+2349126471725"
                  className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>+2349126471725</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+2347040579607"
                  className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>+2347040579607</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-neutral-900 pt-8 sm:flex-row gap-4">
          <p className="text-xs text-neutral-500">
            &copy; {currentYear} TM Football Academy. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-neutral-500">
            <span className="text-neutral-400">Kaduna State, Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
