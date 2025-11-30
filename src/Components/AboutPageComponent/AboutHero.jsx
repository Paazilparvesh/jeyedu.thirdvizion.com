import AboutBg from "/src/assets/AboutBg.png";

export default function AboutSection() {
  return (
    <section
      className="
        relative w-full 
        bg-cover bg-center bg-no-repeat
        pt-32 pb-24 
        md:pt-52 md:pb-40
      "
      style={{
        backgroundImage: `url(${AboutBg})`,
      }}
    >
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/20 md:bg-black/10"></div>

      {/* Content */}
      <div className="text-center font-worksans relative z-10 px-4">
        <p className="text-orange-500 text-xs md:text-sm font-semibold tracking-wide">
          About
        </p>

        <h1 className="text-3xl md:text-5xl font-bold text-indigo-900 mt-3">
          Jeyram Educational Trust
        </h1>
      </div>
    </section>
  );
}
