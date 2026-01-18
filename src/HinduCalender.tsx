import { useState, useEffect, useRef } from "react";
import { Moon, Sun, Calendar } from "lucide-react";

const HinduTithiCalendar = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [moonPhase, setMoonPhase] = useState(0);

  //   useEffect(() => {
  //     const timer = setInterval(
  //       () => setCurrentDate(new Date("2026-01-28")),
  //       1000,
  //     );
  //     return () => clearInterval(timer);
  //   }, []);

  // Calculate moon phase (0 = new moon, 0.5 = full moon)
  useEffect(() => {
    const calculateMoonPhase = (date: Date) => {
      let year = date.getFullYear();
      let month = date.getMonth() + 1;
      const day = date.getDate();

      let c = 0,
        e = 0,
        jd = 0,
        b = 0;
      let y = year;
      let m = month;

      if (month < 3) {
        y = year - 1;
        m = month + 12;
      }

      month++;
      c = 365.25 * y;
      e = 30.6 * m;
      jd = c + e + day - 694039.09;
      jd /= 29.5305882;
      b = Math.floor(jd);
      jd -= b;

      return jd;
    };

    setMoonPhase(calculateMoonPhase(currentDate));
  }, [currentDate]);

  // Calculate Tithi based on moon phase
  const getTithiData = () => {
    const tithiIndex = Math.floor(moonPhase * 30);
    const paksh = tithiIndex < 15 ? "Shukla Paksha" : "Krishna Paksha";
    const tithiNumber = tithiIndex < 15 ? tithiIndex + 1 : tithiIndex - 14;

    const tithiNames = [
      "Pratipada",
      "Dwitiya",
      "Tritiya",
      "Chaturthi",
      "Panchami",
      "Shashthi",
      "Saptami",
      "Ashtami",
      "Navami",
      "Dashami",
      "Ekadashi",
      "Dwadashi",
      "Trayodashi",
      "Chaturdashi",
      "Purnima",
    ];

    const krishnaTithiNames = [
      "Pratipada",
      "Dwitiya",
      "Tritiya",
      "Chaturthi",
      "Panchami",
      "Shashthi",
      "Saptami",
      "Ashtami",
      "Navami",
      "Dashami",
      "Ekadashi",
      "Dwadashi",
      "Trayodashi",
      "Chaturdashi",
      "Amavasya",
    ];

    const tithiName =
      paksh === "Shukla Paksha"
        ? tithiNames[tithiNumber - 1]
        : krishnaTithiNames[tithiNumber - 1];

    return { tithiNumber, tithiName, paksh };
  };

  // Get Nakshatra (simplified calculation)
  //   const getNakshatra = () => {
  //     const nakshatras = [
  //       "Ashwini",
  //       "Bharani",
  //       "Krittika",
  //       "Rohini",
  //       "Mrigashira",
  //       "Ardra",
  //       "Punarvasu",
  //       "Pushya",
  //       "Ashlesha",
  //       "Magha",
  //       "Purva Phalguni",
  //       "Uttara Phalguni",
  //       "Hasta",
  //       "Chitra",
  //       "Swati",
  //       "Vishakha",
  //       "Anuradha",
  //       "Jyeshtha",
  //       "Mula",
  //       "Purva Ashadha",
  //       "Uttara Ashadha",
  //       "Shravana",
  //       "Dhanishta",
  //       "Shatabhisha",
  //       "Purva Bhadrapada",
  //       "Uttara Bhadrapada",
  //       "Revati",
  //     ];

  //     const nakshatraIndex = Math.floor((moonPhase * 27) % 27);
  //     return nakshatras[nakshatraIndex];
  //   };

  // Get Maas (month)
  const getMaas = () => {
    const maasNames = [
      "Chaitra",
      "Vaishakha",
      "Jyeshtha",
      "Ashadha",
      "Shravana",
      "Bhadrapada",
      "Ashwin",
      "Kartik",
      "Margashirsha",
      "Pausha",
      "Magha",
      "Phalguna",
    ];

    const monthIndex = (currentDate.getMonth() + 10) % 12;
    return maasNames[monthIndex];
  };

  const { tithiNumber, tithiName, paksh } = getTithiData();
  //   const nakshatra = getNakshatra();
  const maas = getMaas();

  // Generate stars for background
  const generateStars = () => {
    return Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.3,
    }));
  };

  const [stars] = useState(generateStars());

  const openCalendar = () => {
    inputRef.current?.showPicker(); // supported in modern browsers
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-[#020027] to-slate-950 text-white relative overflow-hidden">
      {/* Star background */}
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div
            className="flex items-center justify-center gap-2 mb-2"
            onClick={openCalendar}
          >
            <Calendar className="w-5 h-5 md:w-6 md:h-6 text-indigo-400" />
            <input
              ref={inputRef}
              type="date"
              value={currentDate.toISOString().split("T")[0]}
              onChange={(e) => {
                const selectedDate = new Date(e.target.value); // string → Date
                setCurrentDate(selectedDate);
              }}
              className="absolute opacity-0 pointer-events-none"
            />
            <p className="text-sm md:text-base text-gray-400 font-light">
              {currentDate.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Main Tithi Display */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-indigo-950/20 rounded-3xl p-6 md:p-12 border border-indigo-500/20 shadow-2xl">
            {/* Tithi Number and Name */}
            <div className="text-center mb-8 md:mb-12">
              <div className="text-7xl md:text-8xl text-gray-300 font-light">
                {tithiNumber}
              </div>
              <div className="text-2xl md:text-2xl font-bold mb-4 text-white">
                {tithiName}
              </div>
            </div>

            {/* Moon Phase Visualization */}
            <div className="flex justify-center mb-8 md:mb-12">
              <div className="relative w-30 h-30 md:w-40 md:h-40">
                <div className="absolute inset-0 rounded-full bg-radial-[at_25%_25%] from-slate-800 to-slate-950 shadow-lg">
                  <div
                    className="absolute inset-0 rounded-full bg-radial-[at_25%_25%] from-white to-zinc-900 to-75%"
                    style={{
                      clipPath:
                        moonPhase < 0.5
                          ? `inset(0 ${(0.5 - moonPhase) * 200}% 0 0)`
                          : `inset(0 0 0 ${(moonPhase - 0.5) * 200}%)`,
                    }}
                  />
                </div>
                {/* <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-gray-400 whitespace-nowrap">
                  {paksh === "Shukla Paksha"
                    ? (moonPhase * 100).toFixed(1)
                    : (100 - moonPhase * 100).toFixed(1)}
                  % illuminated
                </div> */}
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6 mt-12">
              {/* Paksha */}
              <div className="bg-indigo-950/40 rounded-2xl p-6 border border-indigo-500/20 text-center">
                <div className="flex justify-center mb-3">
                  {paksh === "Shukla Paksha" ? (
                    <Sun className="w-8 h-8 text-yellow-400" />
                  ) : (
                    <Moon className="w-8 h-8 text-blue-300" />
                  )}
                </div>
                <div className="text-xs md:text-sm text-gray-400 mb-2">
                  Paksha
                </div>
                <div className="text-lg md:text-xl font-semibold text-white">
                  {paksh.split(" ")[0]}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {paksh === "Shukla Paksha" ? "Waxing Phase" : "Waning Phase"}
                </div>
              </div>

              {/* Maas */}
              <div className="bg-indigo-950/40 rounded-2xl p-6 border border-purple-500/20 text-center">
                <div className="flex justify-center mb-3">
                  <Calendar className="w-8 h-8 text-purple-400" />
                </div>
                <div className="text-xs md:text-sm text-gray-400 mb-2">
                  Maas (Month)
                </div>
                <div className="text-lg md:text-xl font-semibold text-white">
                  {maas}
                </div>
                <div className="text-xs text-gray-500 mt-1">Lunar Month</div>
              </div>
              {/* Nakshatra */}
              {/* <div className="bg-blue-950/40 rounded-2xl p-6 border border-blue-500/20 text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-8 h-8 text-blue-400">✦</div>
                </div>
                <div className="text-xs md:text-sm text-gray-400 mb-2">
                  Nakshatra
                </div>
                <div className="text-lg md:text-xl font-semibold text-white">
                  {nakshatra}
                </div>
                <div className="text-xs text-gray-500 mt-1">Lunar Mansion</div>
              </div> */}
            </div>

            {/* Scientific Note */}
            <div className="mt-8 md:mt-12 p-4 md:p-6 bg-slate-900/50 rounded-xl border border-slate-700/50">
              <p className="text-xs md:text-sm text-gray-400 text-center leading-relaxed">
                <span className="font-semibold text-indigo-300">
                  Scientific Basis:
                </span>{" "}
                The Hindu calendar is a lunisolar system based on actual
                astronomical positions of the Sun and Moon. Tithi represents the
                angular distance between the Sun and Moon, Nakshatra indicates
                the Moon's position relative to fixed stars, and Paksha denotes
                the lunar phase cycle.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-xs md:text-sm text-gray-500">
          Real-time astronomical calculations • Updated every second
        </div>
      </div>
    </div>
  );
};

export default HinduTithiCalendar;
