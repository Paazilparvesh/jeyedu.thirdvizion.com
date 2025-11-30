import { useEffect, useState } from "react";
import Header from "/src/Components/Header.jsx";
import { FaUserCircle, FaBook } from "react-icons/fa";

// ===============================
// STATIC COURSE LIST (same as MainCourse)
// ===============================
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


function StudentDashboard() {
    const [name, setName] = useState("");
    const [mail, setMail] = useState("");
    const [enrolled, setEnrolled] = useState([]);

    useEffect(() => {
        // Get user info from localStorage
        const storedName = localStorage.getItem("userName") || "Student";
        const storedEmail = localStorage.getItem("userEmail") || "No Email";

        setName(storedName);
        setMail(storedEmail);

        // Get enrolled courses
        const enrolledData = JSON.parse(localStorage.getItem("enrolledCourses") || "{}");

        // Filter static courses
        const enrolledList = courses.filter((c) => enrolledData[c.id]);

        setEnrolled(enrolledList);
    }, []);

    return (
        <>
            <Header />

            <div className="w-full min-h-screen pt-20 px-4 md:px-8 lg:px-16 bg-orange-50 text-black font-mono">

                {/* =============================
            PROFILE CARD
        ============================== */}
                <div className="w-full rounded-xl p-6 mb-10 shadow-xl bg-white hover:shadow-2xl transition-all">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="text-7xl text-gray-400 p-2 rounded-full border-4 border-orange-400">
                            <FaUserCircle />
                        </div>

                        <div className="text-center md:text-start">
                            <p className="text-2xl font-bold text-orange-600">{name}</p>
                            <p className="text-gray-600">{mail}</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap justify-between gap-4 mt-6">
                        <div className="flex-1 min-w-[100px] text-center rounded-xl p-4 bg-orange-50">
                            <p className="text-xl font-bold text-orange-500">{enrolled.length}</p>
                            <p className="text-sm mt-1">Courses Enrolled</p>
                        </div>

                        <div className="flex-1 min-w-[100px] text-center rounded-xl p-4 bg-orange-50">
                            <p className="text-xl font-bold text-orange-400">0</p>
                            <p className="text-sm mt-1">Certificates Gained</p>
                        </div>

                        <div className="flex-1 min-w-[100px] text-center rounded-xl p-4 bg-orange-50">
                            <p className="text-xl font-bold text-orange-600">0</p>
                            <p className="text-sm mt-1">Courses Completed</p>
                        </div>
                    </div>
                </div>

                {/* =============================
            ENROLLED COURSES LIST
        ============================== */}
                <h2 className="text-2xl sm:text-3xl mb-6 font-semibold text-orange-600">
                    Your Courses
                </h2>

                {enrolled.length === 0 ? (
                    <p className="text-gray-600 text-lg">You have not enrolled in any course yet.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {enrolled.map((item, index) => (
                            <div
                                key={index}
                                className="p-5 rounded-2xl shadow-sm bg-white border border-orange-100 hover:shadow-lg hover:scale-[1.015] transition-all"
                            >
                                {/* Course Image or Icon */}
                                <div className="flex items-center gap-4">
                                    {item.course_image ? (
                                        <img
                                            src={item.course_image}
                                            className="w-16 h-16 object-cover rounded-lg"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-orange-100 text-orange-700 rounded-lg flex items-center justify-center text-xl">
                                            <FaBook />
                                        </div>
                                    )}

                                    <div className="flex-1">
                                        <p className="font-semibold text-lg truncate">{item.name}</p>
                                        <p className="text-sm text-gray-500">Enrolled</p>
                                    </div>
                                </div>

                                {/* Static Progress Bar */}
                                <div className="mt-3">
                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span>0% Completed</span>
                                    </div>

                                    <div className="w-full h-2 bg-orange-100 rounded-full mt-1">
                                        <div className="h-full bg-orange-500" style={{ width: "0%" }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default StudentDashboard;
