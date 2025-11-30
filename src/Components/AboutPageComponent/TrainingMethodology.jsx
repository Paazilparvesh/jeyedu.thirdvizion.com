export default function TrainingMethodology() {
  const items = [
    "The Training Goals",
    "Regularly Adopting The New Skills",
    "New Techniques For The Old Skills",
    "Continue To Observe And Research On The Skill Gapes .",
    "Regularly Survey On The Demand & Supply Of The Industries .",
    "Producing Industry Need Work Forces .",
  ];

  return (
    <section className="w-full bg-[#e7e7e7] py-12 px-4 sm:px-8 md:px-16">

      {/* ---------- TITLE ---------- */}
      <h2 className="text-center text-3xl sm:text-4xl font-semibold text-[#c96b1e] tracking-wide">
        Training Methodology
      </h2>

      <p className="text-center text-gray-700 mt-3 sm:mt-4 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
        Our Training Method consist of various aspects that we keep practicing to have a
        standard methodology and specific training techniques, for which we consider
        the below parameters:
      </p>

      {/* ---------- GRID + SVG ---------- */}
      <div className="relative mt-12 sm:mt-16 max-w-6xl mx-auto">

        {/* -------- HORIZONTAL TAPER LINE -------- */}
        <div className="absolute top-[120px] sm:top-[150px] left-0 w-full pointer-events-none hidden sm:block">
          <svg width="100%" height="40" viewBox="0 0 1000 40" preserveAspectRatio="none">
            <defs>
              <linearGradient id="taperX" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#263072" stopOpacity="0" />
                <stop offset="50%" stopColor="#263072" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#263072" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 20 C 200 21, 800 21, 1000 20"
              stroke="url(#taperX)"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

        {/* -------- LEFT VERTICAL TAPER LINE -------- */}
        <div className="absolute left-[33%] top-0 h-full pointer-events-none hidden md:block">
          <svg width="40" height="300" viewBox="0 0 40 300" preserveAspectRatio="none">
            <defs>
              <linearGradient id="taperY" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#263072" stopOpacity="0" />
                <stop offset="50%" stopColor="#263072" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#263072" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M 20 0 C 21 120, 21 180, 20 300"
              stroke="url(#taperY)"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

        {/* -------- RIGHT VERTICAL TAPER LINE -------- */}
        <div className="absolute left-[66%] top-0 h-full pointer-events-none hidden md:block">
          <svg width="40" height="300" viewBox="0 0 40 300" preserveAspectRatio="none">
            <path
              d="M 20 0 C 21 120, 21 180, 20 300"
              stroke="url(#taperY)"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

        {/* -------- CARDS GRID -------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-12 md:gap-16 relative z-10">
          {items.map((text, index) => (
            <div
              key={index}
              className="bg-[#efefef] rounded-lg h-24 sm:h-28 md:h-32 
                         flex items-center justify-center text-center 
                         font-medium text-[#1c2a58] text-base sm:text-lg
                         shadow-md px-4"
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
