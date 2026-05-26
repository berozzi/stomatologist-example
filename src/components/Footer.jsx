import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-pastel-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                C
              </div>
              <span className="font-heading font-semibold text-lg">
                Centrum Stomatologii
              </span>
            </div>
            <p className="text-pastel-blue-200 text-sm leading-relaxed">
              Twój uśmiech jest naszą pasją. Zapewniamy kompleksową opiekę stomatologiczną w przyjaznej atmosferze.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Szybkie linki</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/stomatologia" className="text-pastel-blue-200 hover:text-white text-sm transition">
                  Stomatologia
                </Link>
              </li>
              <li>
                <Link to="/o-nas" className="text-pastel-blue-200 hover:text-white text-sm transition">
                  O nas
                </Link>
              </li>
              <li>
                <Link to="/nasi-lekarze" className="text-pastel-blue-200 hover:text-white text-sm transition">
                  Nasi lekarze
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-pastel-blue-200 hover:text-white text-sm transition">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-2 text-pastel-blue-200 text-sm">
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                ul. Stomatologiczna 123, 00-001 Warszawa
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +48 22 123 45 67
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                kontakt@centrumstomatologii.pl
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-pastel-blue-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Centrum Stomatologii. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
}
