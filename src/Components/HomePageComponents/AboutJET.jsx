import React from 'react';
import { GraduationCap, Monitor, Smartphone } from 'lucide-react';

export default function AboutJET() {
  return (
    <div className="min-h-screen bg-[#e5e5e5] py-8 px-4 sm:py-12 sm:px-6 lg:px-4">
      <div className="max-w-6xl mx-auto">

        {/* About Us Button - Mobile & Tablet */}
        <div className="flex justify-center mt-6 mb-8 sm:mt-10 sm:mb-6">
          <button className="px-6 py-3 sm:px-4 sm:py-2 bg-[#e5e5e5] border-2 border-[#1e2366] text-[#1e2366] rounded-full text-base sm:text-lg font-medium hover:bg-[#1e2366] hover:text-white transition-colors duration-300">
            About Us
          </button>
        </div>

        {/* JET Skills Title */}
        <h1 className="text-4xl sm:text-5xl font-serif text-orange-600 text-center mb-6 sm:mb-8">
          JET Skills
        </h1>

        {/* Main Description */}
        <div className="mb-12 sm:mb-16">
          <p className="text-center text-gray-700 text-base sm:text-[18px] leading-relaxed sm:leading-loose max-w-5xl mx-auto px-2 sm:px-0">
            Jeyram Educational Trust (JET) popularly known as JET Skills founded in the year of 2009 by the Managing Trustee cum Chief Executive Officer, Shri J. Balakrishnan, a dynamic businessman and diplomat with the vision to create a platform through the Trust which would offer quality Education to all the category of the pupils especially to the underprivileged and weaker sections of our society who could not pursue their education due to limited means. We understand the Social construction of knowledge and skills is playing a vital role in management science. Indeed, no theory can simply describe the empirical realities as they are, nor any set of skills could be effectively used in all business situations. We frequently and carefully survey various trades and sectors for producing our trainees as per the industry demands.
          </p>
        </div>

        {/* Mobile-Specific Design */}
        <div className="block lg:hidden">
          {/* Employment Enhancement Section - Mobile */}
          <div className="bg-white rounded-2xl p-6 mb-8 shadow-lg border border-gray-200">
            <h2 className="text-orange-600 text-xl font-bold mb-4 text-center">
              Employment Enhancement & Skill Empowerment Initiatives
            </h2>
            <p className="text-gray-700 text-base leading-relaxed text-center">
              These initiatives help individuals gain relevant skills, connect with job opportunities, and access career-building resources.
            </p>
          </div>

          {/* Cards Stack - Mobile */}
          <div className="space-y-6">
            {[
              { 
                title: "Professional Mentoring", 
                icon: <GraduationCap className="w-6 h-6" />,
                description: "Empowering students with knowledge and hands-on guidance"
              },
              { 
                title: "Interactive Webinars", 
                icon: <Monitor className="w-6 h-6" />,
                description: "Engaging online sessions for skill development"
              },
              { 
                title: "Quick Enrollment", 
                icon: <Smartphone className="w-6 h-6" />,
                description: "Easy and fast registration process for courses"
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border-2 border-[#d8d8d8] overflow-hidden transition-all duration-300 group hover:bg-orange-400 hover:border-orange-500 hover:shadow-xl"
              >
                <div className="p-6 flex items-start space-x-4">
                  {/* Icon Container */}
                  <div className="flex-shrink-0">
                    <div className="bg-indigo-900 rounded-full p-3 group-hover:bg-white transition-all duration-300">
                      {React.cloneElement(item.icon, {
                        className: "w-6 h-6 text-white group-hover:text-orange-400 transition-all duration-300"
                      })}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-white transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm group-hover:text-white transition-all duration-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop & Tablet Design */}
        <div className="hidden lg:flex flex-col md:flex-row gap-12 items-start">

          {/* Left Section */}
          <div className="md:w-1/3">
            <h2 className="text-orange-600 text-lg font-bold mb-3">
              Employment Enhancement & Skill<br />Empowerment Initiatives
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              These initiatives help individuals gain relevant skills, connect with job opportunities, and access career-building resources.
            </p>
          </div>

          {/* Right Section - 3 Equal Cards */}
          <div className="md:w-2/3 flex flex-col md:flex-row gap-6">
            {[
              { 
                title: "Professional Mentoring", 
                icon: <GraduationCap className="w-8 h-8" />,
                description: "Empowering students with knowledge and hands-on guidance"
              },
              { 
                title: "Interactive Webinars", 
                icon: <Monitor className="w-8 h-8" />,
                description: "Engaging online sessions for skill development"
              },
              { 
                title: "Quick Enrollment", 
                icon: <Smartphone className="w-8 h-8" />,
                description: "Easy and fast registration process for courses"
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex-1 bg-[#e5e5e5] rounded-lg border-2 border-[#d8d8d8] overflow-hidden flex flex-col 
                transition-all duration-300 group hover:bg-orange-400 hover:border-orange-500 hover:shadow-lg"
              >
                {/* Content with Icon */}
                <div className="p-5 flex flex-col">
                  {/* Icon positioned on the left */}
                  <div className="mb-4">
                    <div className="bg-indigo-900 rounded-full p-4 group-hover:bg-white transition-all duration-300 w-fit">
                      {React.cloneElement(item.icon, {
                        className: "w-8 h-8 text-white group-hover:text-orange-400 transition-all duration-300"
                      })}
                    </div>
                  </div>
                  
                  <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-white transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm group-hover:text-white transition-all duration-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tablet-Specific Layout (768px - 1023px) */}
        <div className="hidden md:flex lg:hidden flex-col gap-8">
          {/* Employment Enhancement Section - Tablet */}
          <div className="text-center mb-4">
            <h2 className="text-orange-600 text-2xl font-bold mb-4">
              Employment Enhancement & Skill Empowerment Initiatives
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
              These initiatives help individuals gain relevant skills, connect with job opportunities, and access career-building resources.
            </p>
          </div>

          {/* Cards Grid - Tablet */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { 
                title: "Professional Mentoring", 
                icon: <GraduationCap className="w-7 h-7" />,
                description: "Empowering students with knowledge and hands-on guidance"
              },
              { 
                title: "Interactive Webinars", 
                icon: <Monitor className="w-7 h-7" />,
                description: "Engaging online sessions for skill development"
              },
              { 
                title: "Quick Enrollment", 
                icon: <Smartphone className="w-7 h-7" />,
                description: "Easy and fast registration process for courses"
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border-2 border-[#d8d8d8] overflow-hidden transition-all duration-300 group hover:bg-orange-400 hover:border-orange-500 hover:shadow-lg"
              >
                <div className="p-6 flex flex-col">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className="bg-indigo-900 rounded-full p-3 group-hover:bg-white transition-all duration-300 w-fit">
                      {React.cloneElement(item.icon, {
                        className: "w-7 h-7 text-white group-hover:text-orange-400 transition-all duration-300"
                      })}
                    </div>
                  </div>
                  
                  <h3 className="text-gray-900 font-bold text-lg mb-3 group-hover:text-white transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm group-hover:text-white transition-all duration-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}