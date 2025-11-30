import logo1 from "/src/assets/Patnerlogo/Aerospace_logo.png";
import logo2 from "/src/assets/Patnerlogo/HCSC_1.png";
import logo3 from "/src/assets/Patnerlogo/IASC.png";
import logo4 from "/src/assets/Patnerlogo/mepsc_logo.png";
import logo5 from "/src/assets/Patnerlogo/nos-1.png";
import logo6 from "/src/assets/Patnerlogo/nos-2.png";
import logo7 from "/src/assets/Patnerlogo/nos-3.png";
import logo8 from "/src/assets/Patnerlogo/nos-4.png";
import logo9 from "/src/assets/Patnerlogo/nos-5.png";
import logo10 from "/src/assets/Patnerlogo/nos-6.png";

import logo11 from "/src/assets/Patnerlogo/OurPartnerslogo/apsdc-1.png";
import logo12 from "/src/assets/Patnerlogo/OurPartnerslogo/moma-1.png";
import logo13 from "/src/assets/Patnerlogo/OurPartnerslogo/mord-1.png";
import logo14 from "/src/assets/Patnerlogo/OurPartnerslogo/msme-1.png";
import logo15 from "/src/assets/Patnerlogo/OurPartnerslogo/tnsdc-1.png";

import logo16 from "/src/assets/Patnerlogo/OurAssociate/1-1.png";
import logo17 from "/src/assets/Patnerlogo/OurAssociate/2-1.png";
import logo18 from "/src/assets/Patnerlogo/OurAssociate/ddu-gky-1.webp";
import logo19 from "/src/assets/Patnerlogo/OurAssociate/national-1.png";
import logo20 from "/src/assets/Patnerlogo/OurAssociate/ndlm-1.png";
import logo21 from "/src/assets/Patnerlogo/OurAssociate/tncdw-1.png";

// Logos
const sscLogos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9, logo10];
const partnerLogos = [logo11, logo12, logo13, logo14, logo15];
const associateLogos = [logo16, logo17, logo18, logo19, logo20, logo21];

function ScrollingRow({ logos, reverse }) {
  return (
    <div className="w-full overflow-hidden relative py-6">
      {/* Gradient edges */}
      <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white dark:from-black to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white dark:from-black to-transparent pointer-events-none z-10" />

      <div
        className={`flex items-center gap-10 md:gap-14 w-max ${reverse ? "scroll-reverse" : "scroll"
          }`}
      >
        {[...logos, ...logos].map((logo, idx) => (
          <div key={idx} className="w-[90px] h-[60px] sm:w-[110px] sm:h-[70px] md:w-[140px] md:h-[90px]">
            <img
              src={logo}
              alt={`logo-${idx}`}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }

        .scroll {
          animation: scroll 25s linear infinite;
        }
        .scroll-reverse {
          animation: scroll-reverse 25s linear infinite;
        }

        @media (max-width: 640px) {
          .scroll, .scroll-reverse {
            animation-duration: 35s; /* slower on mobile */
          }
        }
      `}</style>
    </div>
  );
}

export default function Partners() {

  return (
    <div
      className={`py-16 px-4 transition-colors duration-500 bg-white text-black
        }`}
    >
      {/* SSC */}
      <h2 className="text-3xl md:text-5xl font-news text-center text-[#F97316] font-bold">
        Sector Skill Council (SSC)
      </h2>
      <ScrollingRow logos={sscLogos} reverse={false} />

      {/* OUR PARTNERS */}
      <h2 className="text-3xl md:text-5xl font-news text-center mt-16 text-[#F97316] font-bold">
        Our Partners
      </h2>
      <ScrollingRow logos={partnerLogos} reverse={true} />

      {/* ASSOCIATES */}
      <h2 className="text-3xl md:text-5xl font-news text-center mt-16 text-[#F97316] font-bold">
        Our Associates
      </h2>
      <ScrollingRow logos={associateLogos} reverse={false} />
    </div>
  );
}
