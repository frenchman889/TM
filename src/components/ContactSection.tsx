import { MapPin, Building, Mail, Phone } from 'lucide-react';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative bg-neutral-950 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2
            id="contact-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Locations &amp; Direct Contact
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400">
            Visit TM Football Academy at our training ground or administrative office in Kaduna State, or reach out directly.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Training Ground */}
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-emerald-500/40">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-white">Training Ground</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
              Open Prison Field, Ungwan Sunday Television, Kaduna State
            </p>
          </div>

          {/* Admin Office */}
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-emerald-500/40">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Building className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-white">Admin Office</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
              No. 1 Post Office Road, High Cost, Barnawa Narayi, Kaduna State
            </p>
          </div>

          {/* Email Contact */}
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-emerald-500/40">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-white">Email Address</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300 break-all">
              <a
                href="mailto:tmfootballacademy26@gmail.com"
                className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                tmfootballacademy26@gmail.com
              </a>
            </p>
          </div>

          {/* Phone Numbers */}
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-emerald-500/40">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-white">Phone Numbers</h3>
            <div className="mt-2 flex flex-col space-y-1.5 text-sm">
              <a
                href="tel:+2349126471725"
                className="text-neutral-300 hover:text-emerald-400 transition-colors font-medium"
              >
                +234 912 647 1725
              </a>
              <a
                href="tel:+2347040579607"
                className="text-neutral-300 hover:text-emerald-400 transition-colors font-medium"
              >
                +234 704 057 9607
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
