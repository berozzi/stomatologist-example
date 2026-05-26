import { useState } from "react";

const dayNames = {
  "Monday": "Poniedziałek",
  "Tuesday": "Wtorek",
  "Wednesday": "Środa",
  "Thursday": "Czwartek",
  "Friday": "Piątek",
  "Saturday": "Sobota",
  "Sunday": "Niedziela",
};

export default function DoctorCalendar({ doctor }) {
  const [selectedDate, setSelectedDate] = useState(null);

  const dates = Object.keys(doctor.schedule).sort();

  if (dates.length === 0) {
    return (
      <div className="text-sm text-text-secondary italic">
        Brak dostępnych terminów w najbliższym czasie.
      </div>
    );
  }

  const formatDate = (dateStr) => {
    const [y, m, d] = dateStr.split("-");
    const date = new Date(+y, +m - 1, +d);
    const dayName = dayNames[date.toLocaleDateString("en-US", { weekday: "long" })];
    return `${dayName}, ${d}.${m}.${y}`;
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {dates.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(selectedDate === date ? null : date)}
            className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
              selectedDate === date
                ? "bg-pastel-blue-400 text-white border-pastel-blue-400"
                : "border-pastel-blue-200 text-text-secondary hover:border-pastel-blue-400 hover:text-pastel-blue-600"
            }`}
          >
            {formatDate(date)}
          </button>
        ))}
      </div>

      {selectedDate && (
        <div>
          <p className="text-sm font-medium text-text-secondary mb-2">
            Wolne terminy – {formatDate(selectedDate)}:
          </p>
          {doctor.schedule[selectedDate].length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {doctor.schedule[selectedDate].map((time) => (
                <span
                  key={time}
                  className="px-3 py-1.5 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg"
                >
                  {time}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-text-secondary italic">
              Brak wolnych terminów tego dnia.
            </p>
          )}
        </div>
      )}

      {!selectedDate && (
        <p className="text-sm text-text-secondary italic">
          Kliknij datę, aby zobaczyć wolne godziny.
        </p>
      )}
    </div>
  );
}
