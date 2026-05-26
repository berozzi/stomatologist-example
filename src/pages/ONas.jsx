import { Link } from "react-router-dom";

export default function ONas() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-pastel-blue-500 font-medium text-sm uppercase tracking-wider mb-2">
            Poznaj nas
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-pastel-blue-800 mb-4">
            O nas
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="/images/about-team.jpg"
              alt="Zespół Centrum Stomatologii – lekarze i personel w nowoczesnym, jasnym gabinecie"
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-pastel-blue-800 mb-4">
              Nasza historia
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Centrum Stomatologii powstało z pasji do stomatologii i chęci zapewnienia pacjentom
              opieki na najwyższym poziomie. Od 2014 roku nieustannie rozwijamy naszą placówkę,
              inwestując w nowoczesny sprzęt i podnosząc kwalifikacje zespołu.
            </p>
            <p className="text-text-secondary leading-relaxed mb-4">
              Naszym celem jest nie tylko leczenie zębów, ale przede wszystkim budowanie
              długotrwałych relacji z pacjentami opartych na zaufaniu. Każdego dnia dokładamy
              starań, aby wizyta w naszym gabinecie była jak najbardziej komfortowa i bezstresowa.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Wierzymy, że zdrowy uśmiech to klucz do pewności siebie i dobrego samopoczucia.
              Dlatego traktujemy każdego pacjenta indywidualnie, z należytą uwagą i szacunkiem.
            </p>
          </div>
        </div>

        <div className="bg-pastel-blue-50 rounded-2xl p-8 md:p-12 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-pastel-blue-500 mb-1">10+</div>
              <p className="text-sm text-text-secondary">lat doświadczenia</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-pastel-blue-500 mb-1">15 000+</div>
              <p className="text-sm text-text-secondary">zadowolonych pacjentów</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-pastel-blue-500 mb-1">8</div>
              <p className="text-sm text-text-secondary">specjalistów</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-pastel-blue-500 mb-1">98%</div>
              <p className="text-sm text-text-secondary">poleca nas znajomym</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-pastel-blue-800 mb-4">
            Poznaj nasz zespół
          </h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
            Nasi lekarze to doświadczeni specjaliści, którzy stale podnoszą swoje kwalifikacje.
          </p>
          <Link
            to="/nasi-lekarze"
            className="inline-flex px-8 py-3 bg-pastel-blue-400 text-white rounded-lg font-medium hover:bg-pastel-blue-500 transition shadow-sm"
          >
            Zobacz naszych lekarzy
          </Link>
        </div>
      </div>
    </div>
  );
}
