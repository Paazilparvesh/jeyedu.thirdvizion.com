import Bachground from "/src/assets/WCUBG.png";

export default function WhyChooseUs() {
  const items = [
    { title: "CSR Projects", desc: "A host of content services at your doorstep and Development Projects." },
    { title: "Corporate Alliance", desc: "Recruitment and Staffing solutions for a wide range of JDs in various sectors" },
    { title: "Campus", desc: "Helping school students in nurturing their Vocational skill sets for a brighter future." },
    { title: "Career Counselling", desc: "Implementing placement linked Skill Carrer Development and Projects" },
    { title: "Government Projects", desc: "Implementing placement linked Skill Development Projects for various Central." },
    { title: "Infrastructure", desc: "We have well equipped and good infrastructure for All Training Sectors." },
  ];

  return (
    <div
      className="relative w-full py-16 px-6 flex flex-col items-center font-worksans bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${Bachground})`,
      }}
    >
      {/* --- Opacity Overlay --- */}
      <div className="absolute inset-0 bg-white/50"></div>
      {/* Change /50 → /30 or /60 for lighter or darker opacity */}

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* ---- Title ---- */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#1e1e1e] mb-12">
          Why Choose Us?
        </h2>

        {/* ---- Grid ---- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 border-b-4 border-orange-400"
            >
              <div className="w-10 h-10 rounded-full bg-orange-500 mb-4"></div>

              <h3 className="text-xl font-semibold mb-2 text-[#1f1f1f]">
                {item.title}
              </h3>

              <p className="text-gray-700 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
