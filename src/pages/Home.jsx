import { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-pastel-blue-50 via-white to-pastel-blue-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-pastel-blue-800 leading-tight mb-6">
              Twój uśmiech,<br />
              <span className="text-pastel-blue-500">nasza pasja</span>
            </h1>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              Nowoczesna stomatologia w przyjaznej atmosferze. Zapewniamy kompleksową opiekę
              dla całej rodziny – od profilaktyki po zaawansowane leczenie specjalistyczne.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/kontakt"
                className="px-6 py-3 bg-pastel-blue-400 text-white rounded-lg font-medium hover:bg-pastel-blue-500 transition shadow-sm"
              >
                Umów wizytę
              </Link>
              <Link
                to="/stomatologia"
                className="px-6 py-3 border border-pastel-blue-300 text-pastel-blue-600 rounded-lg font-medium hover:bg-pastel-blue-50 transition"
              >
                Nasze usługi
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full hidden lg:block">
          <img
            src="/images/hero-clinic.jpg"
            alt="Nowoczesne wnętrze gabinetu stomatologicznego z fotelem i sprzętem medycznym"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
      </section>

      {/* Info cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-pastel-blue-50 rounded-2xl p-8 text-center">
              <div className="w-14 h-14 bg-pastel-blue-200 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-pastel-blue-800">
                Bezpieczeństwo
              </h3>
              <p className="text-sm text-text-secondary">
                Stosujemy najwyższe standardy sterylizacji i dezynfekcji. Twoje zdrowie jest dla nas priorytetem.
              </p>
            </div>

            <div className="bg-pastel-blue-50 rounded-2xl p-8 text-center">
              <div className="w-14 h-14 bg-pastel-blue-200 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-pastel-blue-800">
                Nowoczesność
              </h3>
              <p className="text-sm text-text-secondary">
                Korzystamy z najnowocześniejszego sprzętu – mikroskopów, tomografii 3D i systemów CAD/CAM.
              </p>
            </div>

            <div className="bg-pastel-blue-50 rounded-2xl p-8 text-center">
              <div className="w-14 h-14 bg-pastel-blue-200 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-pastel-blue-800">
                Indywidualne podejście
              </h3>
              <p className="text-sm text-text-secondary">
                Każdy pacjent jest dla nas wyjątkowy. Dopasowujemy leczenie do Twoich potrzeb i oczekiwań.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="py-16 bg-pastel-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/about-clinic.jpg"
                alt="Zespół stomatologów w nowoczesnym, jasnym gabinecie podczas konsultacji z pacjentem"
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <p className="text-pastel-blue-500 font-medium text-sm uppercase tracking-wider mb-2">
                O nas
              </p>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-pastel-blue-800 mb-6">
                Gabinet stomatologiczny z doświadczeniem i pasją
              </h2>
              <p className="text-text-secondary leading-relaxed mb-6">
                Od ponad 10 lat dbamy o uśmiechy naszych pacjentów. Nasz zespół tworzą wykwalifikowani
                specjaliści, którzy łączą wieloletnie doświadczenie z najnowszymi osiągnięciami
                stomatologii. Stawiamy na komfort pacjenta – zarówno w kwestii bezbolesnego leczenia,
                jak i przyjaznej atmosfery.
              </p>
              <p className="text-text-secondary leading-relaxed mb-6">
                W codziennej pracy kierujemy się zasadą, że każdy zasługuje na piękny i zdrowy uśmiech.
                Dlatego nieustannie inwestujemy w rozwój – nasz i naszego sprzętu.
              </p>
              <Link
                to="/o-nas"
                className="inline-flex items-center gap-2 text-pastel-blue-600 font-medium hover:text-pastel-blue-700 transition"
              >
                Poznaj nas bliżej
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-pastel-blue-800 mb-4">
            Gotów na wizytę?
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8">
            Skontaktuj się z nami i umów dogodny termin. Sprawdź wolne godziny naszych lekarzy online.
          </p>
          <Link
            to="/kontakt"
            className="inline-flex px-8 py-3 bg-pastel-blue-400 text-white rounded-lg font-medium hover:bg-pastel-blue-500 transition shadow-sm"
          >
            Umów się na wizytę
          </Link>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 bg-pastel-blue-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-pastel-blue-800 text-center mb-4">
            Napisz do nas
          </h2>
          <p className="text-text-secondary text-center mb-10">
            Masz pytania? Wypełnij formularz, a my skontaktujemy się z Tobą najszybciej jak to możliwe.
          </p>

          {sent ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-6 text-center">
              Dziękujemy za wiadomość! Skontaktujemy się z Tobą wkrótce.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">Imię i nazwisko</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-pastel-blue-200 focus:outline-none focus:ring-2 focus:ring-pastel-blue-300 focus:border-transparent bg-white"
                    placeholder="Jan Kowalski"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">Adres e-mail</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-pastel-blue-200 focus:outline-none focus:ring-2 focus:ring-pastel-blue-300 focus:border-transparent bg-white"
                    placeholder="jan@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Telefon</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-pastel-blue-200 focus:outline-none focus:ring-2 focus:ring-pastel-blue-300 focus:border-transparent bg-white"
                  placeholder="+48 123 456 789"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Wiadomość</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2.5 rounded-lg border border-pastel-blue-200 focus:outline-none focus:ring-2 focus:ring-pastel-blue-300 focus:border-transparent bg-white resize-none"
                  placeholder="Opisz czego dotyczy Twoja wiadomość..."
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-pastel-blue-400 text-white rounded-lg font-medium hover:bg-pastel-blue-500 transition shadow-sm"
              >
                Wyślij wiadomość
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
