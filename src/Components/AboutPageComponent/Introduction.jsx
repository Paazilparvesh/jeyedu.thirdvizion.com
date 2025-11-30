import img1 from "/src/assets/Rectangle.png";
import img2 from "/src/assets/Rectangle.png";

export default function IntroductionSection() {
  return (
    <div className="w-full bg-[#f5f5f5] py-16 px-4 sm:px-8 md:px-16">

      {/* ---------- INTRODUCTION TITLE ---------- */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-semibold text-[#d45d28] mb-12">
        Introduction
      </h2>

      {/* ---------- SECTION 1 (Image Left, Text Right) ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">

        {/* LEFT IMAGE */}
        <div className="w-full flex justify-center">
          <img
            src={img1}
            alt="about"
            className="
              w-[260px] h-[260px]
              sm:w-[320px] sm:h-[330px]
              md:w-[380px] md:h-[400px]
              lg:w-[420px] lg:h-[440px]
              bg-[#a89ff3] object-cover rounded-xl
            "
          />
        </div>

        {/* RIGHT TEXT */}
        <div className="text-[#333] leading-relaxed text-[15px] sm:text-[17px] md:text-[18px] tracking-wide">
          <p>
            JEYRAM Educational Trust (JET Skills) is a registered Trust under
            the Indian Trust ACT 1882, a Non–Government Organization (NGO),
            formed with the vision to create a strong platform credible and
            enabling all the underprivileged category of our society and uplift
            them towards earning their livelihoods.
          </p>

          <br />

          <p>
            We at JET Skills develop into adding value to our Skill India Vision
            and thus approach all skill training activities keeping in mind the
            vulnerable student’s perspective and their lives first. We as a
            collective, promote high–quality skill training and employment,
            firmly believe that the Skill India initiative flagged by the
            Government of India will empower the youth of the country with skill
            sets that will make them more employable and productive in their
            work environment.
          </p>
        </div>
      </div>

      {/* ---------- SECTION 2 (Text Left, Image Right) ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT TEXT */}
        <div className="text-[#333] leading-relaxed text-[15px] sm:text-[17px] md:text-[18px] tracking-wide order-2 md:order-1">
          <p>
            JET Skills is working in collaboration with NSDC, the SSCs and the
            State, Central Government schemes and has consultative status at the
            Ministry of Skill Development and Entrepreneurship to push for
            ethical standards in skilling, to provide feedback on youth
            interests, aspirations on skill programs and to reach out to provide
            necessary skills to thousands of youths across PAN India.
          </p>

          <br />

          <p>
            The Institute’s unique training approach is well designed for
            delivering the Industry demanding, employment linked suitable skill
            training with Speed, Scale, and Standards. JET Skills is one among
            the most crucial partners for the Government’s flagship scheme of
            Pradhan Mantri Kaushal Kendra (PMKVY) and DDU–GKY.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full flex justify-center order-1 md:order-2">
          <img
            src={img2}
            alt="about"
            className="
              w-[260px] h-[260px]
              sm:w-[320px] sm:h-[330px]
              md:w-[380px] md:h-[400px]
              lg:w-[420px] lg:h-[440px]
              bg-[#a89ff3] object-cover rounded-xl
            "
          />
        </div>

      </div>
    </div>
  );
}
