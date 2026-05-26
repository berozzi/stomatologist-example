import services from "../data/services";

export default function Stomatologia() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-pastel-blue-500 font-medium text-sm uppercase tracking-wider mb-2">
            Oferta
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-pastel-blue-800 mb-4">
            Stomatologia
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Oferujemy pełen zakres usług stomatologicznych – od profilaktyki po zaawansowane leczenie specjalistyczne.
            Każdy zabieg wykonujemy z najwyższą starannością i dbałością o komfort pacjenta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-pastel-blue-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-40 h-40 sm:h-auto shrink-0">
                  <img
                    src={service.icon}
                    alt={`Zdjęcie przedstawiające procedurę: ${service.title}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-pastel-blue-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
