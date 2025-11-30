import React, { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";

import helpdesk from "/src/assets/PdfContent/Domestic-IT-Helpdesk-Attendant.pdf"
import crm from "/src/assets/PdfContent/Customer-care-executive-Domestic-non-voice.pdf"
import handDevice from "/src/assets/PdfContent/Handheld-Devices-Handset-Tablet-Technician.pdf"
import food from "/src/assets/PdfContent/Food-Beverage-Service-Steward.pdf"
import sewing from "/src/assets/PdfContent/Sewing-Machine-Operator-Knits.pdf"

import Header from "/src/Components/Header.jsx";

// Icons
import { Menu, FileText } from "lucide-react";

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
    pdf: helpdesk,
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
    pdf: crm,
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
    pdf: handDevice,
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
    pdf: food,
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
    pdf: sewing,
  },
];

const pageTitle = "PDF Viewer";


function InnerCourse() {
  const { id, slug } = useParams();

  const Content = courses.find((course) => course.id === id && course.slug === slug);


  if (!Content)
    return (
      <div className="p-10 text-center text-orange-500 font-mono text-xl">
        Course Not Fond
      </div>
    );

  return (
    <div className="font-manrope bg-gray-50 text-gray-900 min-h-screen flex flex-col">

      <Header />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <header className="lg:hidden bg-white border-b border-gray-200 p-3 sticky top-[60px] z-40">
          <div className="flex items-center justify-between">

            <h1 className="text-lg font-bold text-orange-600">PDF Viewer</h1>

            <div className="w-8" />
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-4 sm:p-6 lg:p-10">
          <div className="max-w-7xl mx-auto w-full">

            {/* Breadcrumb */}
            <nav className="mb-4 text-xs sm:text-sm text-gray-500 flex items-center flex-wrap">
              <Link
                to="/course"
                className="hover:text-orange-500 transition"
              >
                Courses
              </Link>
              <span className="mx-2">&gt;</span>
              <Link
                to={`/course/${Content.slug}`}
                className="hover:text-orange-500 transition truncate"
              >
                {Content.name}
              </Link>
              <span className="mx-2">&gt;</span>
              <span className="text-gray-800 font-semibold truncate">
                {pageTitle}
              </span>
            </nav>

            {/* PDF VIEWER */}
            <div className="bg-white rounded-xl shadow border p-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText size={24} className="text-orange-500" />
                <h2 className="text-xl font-semibold">Course Material</h2>
              </div>

              <div className="w-full h-[650px] border rounded-xl overflow-hidden">
                <iframe
                  src={`${Content.pdf}#toolbar=1&navpanes=0&scrollbar=1`}
                  className="w-full h-full"
                  title={Content.name}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InnerCourse;
