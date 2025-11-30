import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Testimonials from "/src/Components/HomePageComponents/Testimonials.jsx";

function MainCourse() {
  const navigate = useNavigate();
  const { slug } = useParams();

  const [pay, setPay] = useState(false);
  const [name, SetName] = useState("");
  const [number, setNumber] = useState("");
  const student_email = localStorage.getItem("userEmail") || "";
  const [error, setError] = useState("");

  const [enrolledCourses, setEnrolledCourses] = useState({});

  const [showModal, setShowModal] = useState({
    visible: false,
    message: "",
    action: null,
  });

  const brandPrimary = "#2A346D";
  const brandSecondary = "#CE6013";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("enrolledCourses") || "{}");
    setEnrolledCourses(saved);
  }, []);

  // ===========================
  // UPDATED COURSE DATA
  // ===========================
  const courses = [
    {
      id: "1",
      slug: "domestic-it-help-desk-attendant",
      name: "Domestic IT Help Desk Attendant",
      sector: "IT-ITES",
      sub_sector: "IT Services",
      occupation: "IT Support Services/Helpdesk",
      reference_id: "SSC/Q0110",
      aligned_to: "NCO-2015/ 3512.0101",
      short_description: "Domestic IT Help desk Attendant in the IT-ITeS Industry is also known as a Helpdesk Executive, Service Desk Executive, Technology Support Executive, IT Support Executive, Helpdesk Coordinator.",
      description:
        "Brief Job Description: Individuals at this job are mainly responsible for the smooth running of computer systems and ensuring users get maximum benefits from them. Individual tasks vary depending on the size and structure of the organization, but may include installing and configuring computer hardware operating systems and applications; monitoring and maintaining computer systems and networks; talking staff/clients through a series of actions, either face to face or over the telephone to help set up systems or resolve issues; troubleshooting system and network problems and diagnosing and solving hardware/software faults etc.",

      price: 499,
      rating: 4.9,
      reviewCount: 612,
    },
    {
      id: "2",
      slug: "crm-domestic-non-voice",
      name: "CRM Domestic Non Voice",
      sector: "IT-ITES",
      sub_sector: "Business Process Management",
      occupation: "Customer Relationship Management",
      reference_id: "SSC/Q2211",
      aligned_to: "NCO-2015/5244.0201",
      short_description: "Domestic Non- Voice in the IT-ITeS Industry is also known as a Customer Service Associate, Customer Service Representative, Customer Care Executive, Customer Service Advisor, Helpdesk Coordinator, Customer Support Representative, Support Engineer, Support Consultant, Process Associate- Transactionetc.",
      description:
        "Brief Job Description: Individuals at this job are responsible for resolving queries and customer cases over web-chat or email. They form the primary layer of contact with the customer and responses may be made on either preexisting email templates or customized mails to the queryrequirement.Personal Attributes: This job requires the individual to either work independently or collaboratively in teams to resolve customer queries effectively. The individual should possess excellent communication skills and should be willing to take up a desk-based job with long hours.",

      price: 499,
      rating: 4.8,
      reviewCount: 488,
    },
    {
      id: "3",
      slug: "handset-repair-engineering",
      name: "Handset Repair Engineering",
      sector: "TELECOM",
      sub_sector: "Handset",
      occupation: "Customer Service",
      reference_id: "TEL/Q2201",
      aligned_to: "NCO-2015/7422.0203",
      short_description: "Brief Job Description: Handset repair engineer is responsible for performing hand setrepair including hardware and softwarecom ponentsand testing the hand set for a dequacy postrepair.",
      description:
        "PersonalAttributes:This job requires the individual to beanalytical andbeableto handle high pressure situations to successfully perform the assigned responsibilities.He should have basic written and oral communication skills and should be able to apply practical judgment to successfully perform the assigned responsibilities.",

      price: 699,
      rating: 5.0,
      reviewCount: 904,
    },
    {
      id: "4",
      slug: "f-b-service-steward",
      name: "F & B Service Steward",
      sector: "TOURISM AND HOSPITALITY",
      sub_sector: "Hotels",
      occupation: "Food & Beverage Service",
      reference_id: "THC/Q0301",
      aligned_to: "NCO-2015/5123.20",
      short_description: "Also known as“Waiteror Waitress”,the Food & Beverage Service Stewardis responsible for efficiently and courteously serving food and beverage to guests of hotel, restaurant, canteens and banquet functions.",
      description: "Brief Job Description: The individual at work greets and seats the guests; takes down their orders; serves them with tableware, food, beverages, and accompaniments; finally clears the used dishes and settles the customer’s accounts as per the company’s policy.Personal Attributes: The job requires the individual to be fit to perform considerable physical activities and have pleasing deportment, healthy habits and good grooming commitment and proficiency.",

      price: 399,
      rating: 4.7,
      reviewCount: 337,
    },
    {
      id: "5",
      slug: "sewing-machine-operator",
      name: "Sewing Machine Operator",
      sector: "Apparel, Made-up’s and Home Furnishing",
      sub_sector: "Apparel",
      occupation: "Sewing Machine Operator - Knits",
      reference_id: "AMH/Q0305",
      aligned_to: "NCO-2004 / 8263.10",
      short_description: "The sewing machine operator is a job role in stitching section committed to the task of stitching of components into final knit garments.",
      description: "BriefJobDescription::FabricSewingMachineOperator(Knits),alsocalleda‘Stitcher orMachinist’isanimportantjob-roleassociatedwithApparel,Made-UpsandHome Furnishing Industry and their manufacturing sector making knit garments. The primary responsibility of sewing machine operator (knits) is to stitch/sew knit fabrics with due care to convert them into garment andapparel.Personal Attributes: The sewing machine operator (knits) should have good eyesight, eye-hand-leg coordination, motor skills and clear vision. He/she should also have good interpersonal skills, be open to learning, have basic understanding of measurements.",

      price: 299,
      rating: 4.9,
      reviewCount: 720,
    },
  ];


  const individual = courses.find((c) => c.slug === slug);

  if (!individual) {
    return (
      <div className="text-center text-red-600 mt-10 font-semibold">
        ❌ Course Not Found
      </div>
    );
  }

  // ======================
  // ENROLLMENT HANDLERS
  // ======================
  function handleEnroll() {
    if (!student_email) {
      setShowModal({
        visible: true,
        message: "Please login to continue!",
        action: () => navigate("/login"),
      });
    } else setPay(true);
  }

  function handleValidateAndPay() {
    if (!name || !number || !student_email) {
      setError("All fields are required.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(number)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    setError("");
    mockPaymentSuccess();
  }

  function mockPaymentSuccess() {
    // SAVE ENROLLMENT
    const updated = { ...enrolledCourses, [individual.id]: true };
    setEnrolledCourses(updated);
    localStorage.setItem("enrolledCourses", JSON.stringify(updated));

    setPay(false);
    setShowModal({
      visible: true,
      message: "🎉 Enrollment Successful!",
      action: () => navigate(`/course/${individual.id}/${slug}`),
    });
  }


  return (
    <>
      {/* ===================== HERO ===================== */}
      <div className="w-full bg-gray-100">
        <div
          className="w-full h-[280px] md:h-[380px] bg-[#2A346D] relative"
        >
          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute bottom-8 left-6 md:left-12 text-white">
            <h1 className="text-3xl md:text-5xl font-bold">{individual.name}</h1>
            <p className="mt-2 text-lg max-w-xl">{individual.short_description}</p>

            <div className="flex items-center gap-4 mt-3">
              <p>⭐ {individual.rating}</p>
              <p>{individual.reviewCount} Reviews</p>
            </div>

            {enrolledCourses[individual.id] ? (
              <button
                className="mt-5 px-6 py-3 rounded-md text-black bg-orange-400 hover:scale-105 transition-all "
                onClick={() => navigate(`/course/${individual.id}/${slug}`)}
              >
                Start Learning
              </button>
            ) : (
              <button
                className="mt-5 px-6 py-3 rounded-md text-white"
                style={{ backgroundColor: brandSecondary }}
                onClick={handleEnroll}
              >
                Enroll Now
              </button>
            )}

          </div>
        </div>
      </div>

      {/* ===================== COURSE DETAILS ===================== */}
      <div className="max-w-8xl mx-auto p-4 md:p-10">

        {/* Metadata Section */}
        <section className="mt-10">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: brandPrimary }}>
            Course Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="p-4 bg-white shadow border rounded">
              <p className="font-semibold">Sector:</p>
              <p>{individual.sector}</p>
            </div>

            <div className="p-4 bg-white shadow border rounded">
              <p className="font-semibold">Sub Sector:</p>
              <p>{individual.sub_sector}</p>
            </div>

            <div className="p-4 bg-white shadow border rounded">
              <p className="font-semibold">Occupation:</p>
              <p>{individual.occupation}</p>
            </div>

            <div className="p-4 bg-white shadow border rounded">
              <p className="font-semibold">Reference ID:</p>
              <p>{individual.reference_id}</p>
            </div>

            <div className="p-4 bg-white shadow border rounded md:col-span-2">
              <p className="font-semibold">Aligned To:</p>
              <p>{individual.aligned_to}</p>
            </div>
          </div>
        </section>

        {/* COURSE DESCRIPTION */}
        <section className="mt-14">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: brandPrimary }}>
            About This Course
          </h2>

          <p className="mt-4 text-gray-700 leading-relaxed">
            {individual.description}
          </p>
        </section>

        {/* WHAT YOU WILL LEARN */}
        <section className="mt-14">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: brandPrimary }}>
            What You Will Learn
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {[
              "Industry-Level Curriculum",
              "Hands-on Practical Training",
              "Soft Skill Development",
              "Real Projects Included",
              "100% Placement Assistance",
              "Certificate After Completion",
            ].map((item, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg shadow bg-white flex items-center gap-3"
              >
                <span className="text-xl text-green-600">✔</span>
                <p className="font-medium">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="mt-14">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: brandPrimary }}>
            Student Testimonials
          </h2>

          <Testimonials />
        </section>

        {/* FAQ */}
        <section className="mt-14 mb-20">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: brandPrimary }}>
            Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-4">
            {[
              { q: "Is placement guaranteed?", a: "Yes, we provide 100% placement assistance." },
              { q: "Is certificate included?", a: "Yes, after course completion." },
              { q: "Is this course beginner friendly?", a: "Yes! No prior experience required." },
            ].map((faq, index) => (
              <details key={index} className="p-4 border rounded-lg bg-white shadow">
                <summary className="font-semibold cursor-pointer">{faq.q}</summary>
                <p className="mt-2 text-gray-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* ========= GLOBAL MODAL ========= */}
      {showModal.visible && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md w-full max-w-md text-center">
            <p className="text-lg mb-4">{showModal.message}</p>
            <button
              className="px-5 py-2 rounded text-white"
              style={{ backgroundColor: brandPrimary }}
              onClick={() => {
                setShowModal({ visible: false, message: "", action: null });
                if (showModal.action) showModal.action();
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* ========= PAYMENT MODAL ========= */}
      {pay && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-lg p-8 rounded-lg shadow-lg relative">
            <button
              className="absolute top-3 right-4 text-3xl"
              onClick={() => setPay(false)}
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold text-center" style={{ color: brandSecondary }}>
              Enter Your Details
            </h2>

            {error && <p className="text-red-500 text-center mt-2">{error}</p>}

            <div className="mt-6 space-y-4">
              <div>
                <label>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => SetName(e.target.value)}
                  className="w-full p-2 bg-gray-100 rounded border"
                />
              </div>

              <div>
                <label>Email</label>
                <input
                  type="email"
                  value={student_email}
                  readOnly
                  className="w-full p-2 bg-gray-100 rounded border cursor-not-allowed"
                />
              </div>

              <div>
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="w-full p-2 bg-gray-100 rounded border"
                />
              </div>
            </div>

            <button
              onClick={handleValidateAndPay}
              className="w-full mt-6 px-6 py-3 rounded text-white font-semibold"
              style={{ backgroundColor: brandPrimary }}
            >
              Pay Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default MainCourse;
