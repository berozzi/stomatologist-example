import { useState } from "react";
import doctors from "../data/doctors";
import DoctorCalendar from "../components/DoctorCalendar";

export default function Kontakt() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", doctor: "", message: "" });
  const [sent, setSent] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", phone: "", doctor: "", message: "" });
  };

  const toggleDoctor = (id) => {
    setSelectedDoctor(selectedDoctor === id ? null : id);
  };

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-pastel-blue-500 font-medium text-sm uppercase tracking-wider mb-2">
            Kontakt
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-pastel-blue-800 mb-4">
            Skontaktuj się z nami
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Masz pytania lub chcesz umówić się na wizytę? Zadzwoń, napisz lub wypełnij formularz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left column – contact form + info */}
          <div>
            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="bg-pastel-blue-50 rounded-xl p-5">
                <div className="w-10 h-10 bg-pastel-blue-200 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-pastel-blue-800 mb-1">Adres</h3>
                <p className="text-sm text-text-secondary">
                  ul. Stomatologiczna 123<br />00-001 Warszawa
                </p>
              </div>
              <div className="bg-pastel-blue-50 rounded-xl p-5">
                <div className="w-10 h-10 bg-pastel-blue-200 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-pastel-blue-800 mb-1">Telefon</h3>
                <p className="text-sm text-text-secondary">
                  +48 22 123 45 67<br />pon.–pt. 8:00–20:00
                </p>
              </div>
              <div className="bg-pastel-blue-50 rounded-xl p-5">
                <div className="w-10 h-10 bg-pastel-blue-200 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-pastel-blue-800 mb-1">E-mail</h3>
                <p className="text-sm text-text-secondary">
                  kontakt@centrumstomatologii.pl
                </p>
              </div>
              <div className="bg-pastel-blue-50 rounded-xl p-5">
                <div className="w-10 h-10 bg-pastel-blue-200 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-pastel-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-pastel-blue-800 mb-1">Godziny otwarcia</h3>
                <p className="text-sm text-text-secondary">
                  pon.–pt.: 8:00–20:00<br />sob.: 9:00–14:00
                </p>
              </div>
            </div>

            {/* Form */}
            {sent ? (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-6 text-center">
                Dziękujemy za wiadomość! Skontaktujemy się z Tobą wkrótce.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-heading font-bold text-pastel-blue-800 mb-2">
                  Formularz kontaktowy
                </h2>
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
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Lekarz (opcjonalnie)
                  </label>
                  <select
                    name="doctor"
                    value={form.doctor}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-pastel-blue-200 focus:outline-none focus:ring-2 focus:ring-pastel-blue-300 focus:border-transparent bg-white"
                  >
                    <option value="">– wybierz –</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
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

          {/* Right column – doctor availability */}
          <div>
            <h2 className="text-2xl font-heading font-bold text-pastel-blue-800 mb-2">
              Sprawdź dostępność lekarzy
            </h2>
            <p className="text-text-secondary mb-6">
              Kliknij na lekarza, aby zobaczyć jego wolne terminy w najbliższych dniach.
              Wyświetlane są tylko godziny wolne od wizyt – zgodnie z RODO nie pokazujemy danych pacjentów.
            </p>

            <div className="space-y-4">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className="border border-pastel-blue-100 rounded-xl overflow-hidden bg-white"
                >
                  <button
                    onClick={() => toggleDoctor(doctor.id)}
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-pastel-blue-50 transition"
                  >
                    <img
                      src={doctor.photo}
                      alt={`Portret lekarza: ${doctor.name}`}
                      className="w-12 h-12 rounded-full object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-pastel-blue-800 truncate">{doctor.name}</p>
                      <p className="text-xs text-text-secondary truncate">
                        {doctor.specialties.join(", ")}
                      </p>
                    </div>
                    <svg
                      className={`w-5 h-5 text-text-secondary shrink-0 transition-transform ${
                        selectedDoctor === doctor.id ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {selectedDoctor === doctor.id && (
                    <div className="px-4 pb-4 pt-0 border-t border-pastel-blue-100">
                      <div className="pt-4">
                        <DoctorCalendar doctor={doctor} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
