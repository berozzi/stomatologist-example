const doctors = [
  {
    id: 1,
    name: "dr n. med. Anna Kowalska",
    specialties: ["Stomatologia ogólna", "Profilaktyka", "Pedodoncja"],
    description:
      "Absolwentka Warszawskiego Uniwersytetu Medycznego. Specjalizuje się w stomatologii zachowawczej i leczeniu dzieci. Z pasją podchodzi do edukacji pacjentów w zakresie profilaktyki.",
    photo: "/images/doctor-anna.jpg",
    schedule: {
      "2026-05-27": ["09:00", "09:30", "10:00", "11:00", "11:30", "13:00", "14:00"],
      "2026-05-28": ["10:00", "10:30", "11:00", "12:00", "12:30", "14:30"],
      "2026-05-29": ["09:00", "09:30", "10:00", "11:30", "13:00", "13:30", "15:00"],
      "2026-06-01": ["08:00", "08:30", "09:00", "10:00", "11:00", "12:00"],
      "2026-06-02": ["09:30", "10:00", "11:00", "11:30", "13:00", "14:00", "14:30"],
    },
  },
  {
    id: 2,
    name: "dr n. med. Piotr Nowak",
    specialties: ["Chirurgia stomatologiczna", "Implantologia"],
    description:
      "Specjalista chirurgii stomatologicznej z 15-letnim doświadczeniem. Wykonuje zabiegi ekstrakcji zębów mądrości, implantacji oraz rekonstrukcji kości.",
    photo: "/images/doctor-piotr.jpg",
    schedule: {
      "2026-05-27": ["10:00", "11:00", "12:00", "14:00", "15:00"],
      "2026-05-28": ["09:00", "09:30", "10:30", "12:00", "13:00", "15:30"],
      "2026-05-29": ["08:00", "09:00", "10:00", "11:00", "13:00"],
      "2026-06-01": ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00"],
      "2026-06-02": ["09:00", "09:30", "10:30", "11:30", "12:30", "14:00"],
    },
  },
  {
    id: 3,
    name: "lek. dent. Maria Wiśniewska",
    specialties: ["Ortodoncja", "Leczenie wad zgryzu"],
    description:
      "Ortodontka specjalizująca się w leczeniu dzieci i dorosłych. Stosuje nowoczesne metody leczenia – aparaty stałe, ruchome oraz nakładki przezroczyste Invisalign.",
    photo: "/images/doctor-maria.jpg",
    schedule: {
      "2026-05-27": ["08:00", "08:30", "09:30", "10:30", "12:00", "13:30"],
      "2026-05-28": ["11:00", "11:30", "12:00", "14:00", "15:00", "16:00"],
      "2026-05-29": ["09:00", "10:00", "10:30", "11:30", "13:00", "14:00"],
      "2026-06-01": ["08:30", "09:30", "10:30", "11:30", "13:00", "14:30"],
      "2026-06-02": ["10:00", "10:30", "11:00", "12:00", "13:30", "15:00"],
    },
  },
  {
    id: 4,
    name: "lek. dent. Janusz Kowalczyk",
    specialties: ["Endodoncja", "Stomatologia estetyczna"],
    description:
      "Ekspert w leczeniu kanałowym pod mikroskopem. Zajmuje się również stomatologią estetyczną – licówki, wybielanie i bondig. Stale podnosi kwalifikacje na kursach w kraju i za granicą.",
    photo: "/images/doctor-janusz.jpg",
    schedule: {
      "2026-05-27": ["11:00", "12:00", "13:00", "14:30", "15:30"],
      "2026-05-28": ["08:00", "09:00", "10:00", "11:00", "13:30", "14:30"],
      "2026-05-29": ["10:00", "11:00", "12:00", "13:30", "15:00", "16:00"],
      "2026-06-01": ["09:00", "10:00", "11:00", "12:30", "14:00", "15:00"],
      "2026-06-02": ["08:00", "08:30", "09:30", "10:30", "12:00", "13:00"],
    },
  },
];

export default doctors;
