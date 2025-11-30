import bgImage from '/src/assets/ContactBg.png';

const ContactHero = () => {
  return (
    <div
      className="w-full min-h-[100vh] py-12 sm:py-16 md:py-20 lg:py-24 flex flex-col items-center justify-center text-center px-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* "Contact" Label */}
      <span className="text-orange-600 font-medium text-lg sm:text-xl md:text-2xl lg:text-[30px] mb-2 tracking-wide">
        Contact
      </span>

      {/* "Get in Touch" Heading - Responsive sizing */}
      <h1 className="text-[#2e306e] font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-[115px] leading-tight">
        Get in Touch
      </h1>
    </div>
  );
};

export default ContactHero;
