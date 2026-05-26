import doctors from "../data/doctors";

export default function NasiLekarze() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-pastel-blue-500 font-medium text-sm uppercase tracking-wider mb-2">
            Zespół
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-pastel-blue-800 mb-4">
            Nasi lekarze
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Poznaj nasz zespół wykwalifikowanych stomatologów. Każdy z nich to specjalista w swojej
            dziedzinie, dla którego dobro pacjenta jest najważniejsze.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-2xl border border-pastel-blue-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-48 h-64 sm:h-auto shrink-0">
                  <img
                    src={doctor.photo}
                    alt={`Portret lekarza: ${doctor.name} – specjalista stomatologii`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1">
                  <h3 className="font-heading font-semibold text-lg text-pastel-blue-800 mb-1">
                    {doctor.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {doctor.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="text-xs bg-pastel-blue-50 text-pastel-blue-600 px-2 py-0.5 rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {doctor.description}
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
