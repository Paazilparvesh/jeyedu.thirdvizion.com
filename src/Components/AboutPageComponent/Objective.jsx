export default function ObjectiveSection() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-20">
      {/* Title */}
      <h2 className="text-center text-3xl md:text-4xl font-semibold text-[#c96a1b]">
        Objective of Skill Development Projects
      </h2>

      {/* Underline SVG – Blue */}
      <div className="flex justify-center mt-3 mb-10">
        <svg
          width="200"
          height="10"
          viewBox="0 0 200 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="0"
            y1="5"
            x2="200"
            y2="5"
            stroke="#01365C"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Paragraph 1 */}
      <p className="text-center text-gray-800 text-[17px] leading-[1.9] max-w-5xl mx-auto">
        The main objective of JET Skills into the Education Industry is to provide
        adequate training in market–relevant skills to many un–employed youths in India.
        Training at JET Skills ensures holistic development of trainees. In addition to
        technical skills, training at JET Skills also focuses on other dimensions of
        skill building, such as numerical ability, science, basic IT, industry
        orientation, communication, soft skills & personality development, and work
        ethics, and places special emphasis on Safety, Health & Environment (SHE)
        considering the sector’s specific need.
      </p>

      {/* Paragraph 2 */}
      <p className="text-center text-gray-800 text-[17px] leading-[1.9] max-w-5xl mx-auto mt-10">
        JET Skills strongly believe that the future training comprise skills, abilities,
        and learning dispositions that have been identified as being required for success
        in future. This is part of a growing international movement focusing on the
        skills required for students to master in preparation for success in a rapidly
        changing digital society. Many of these skills are also associated with deeper
        learning, which is based on mastering skills such as analytic reasoning, complex
        problem solving, and teamwork. These skills differ from traditional academic
        skills in that they are not primarily content knowledge–based.
      </p>
    </section>
  );
}
