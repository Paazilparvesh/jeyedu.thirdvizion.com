import React from 'react';

const JetSkillsFooter = () => {
  return (
    <footer className="bg-orange-500 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* JET SKILLS Description */}
          <div>
            <h3 className="text-xl font-bold mb-4">JET SKILLS</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              JETRAM Educational Trust (JET) SKills has been established to provide unique technology
              and case study-based training and produce Skill workers. Manufacturing specialists,
              Engineers, Managers, Assistants as well as other industry professionals and executives.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-bold mb-4">QUICK LINKS</h3>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Training', 'Placement', 'Gallery', 'Careers', 'Contact us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RECENT NEWS */}
          <div>
            <h3 className="text-xl font-bold mb-4">RECENT NEWS</h3>
            <ul className="space-y-3">
              <li className="text-gray-300 text-sm">
                Order received from TNSLRM for JET SKILLS under the DDU-GKY scheme
              </li>
              <li className="text-gray-300 text-sm">
                Glad to inform JET SKills has become NSDC Partner
              </li>
              <li className="text-gray-300 text-sm">
                Signed MoU with MRK Mill - Placement for 600 trainees.
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-xl font-bold mb-4">CONTACT</h3>
            <address className="text-gray-300 text-sm not-italic leading-relaxed">
              NO: 140/282, Second Floor,<br />
              Thuraimangalam, Perambalur-621220,<br />
              <div className="my-2">
                <a href="mailto:jedutrust@gmail.com" className="hover:text-white">jedutrust@gmail.com</a><br />
                <a href="mailto:jrt@jeyedu.co.in" className="hover:text-white">jrt@jeyedu.co.in</a>
              </div>
              <div className="my-2">
                04328-224821 / +91 4238 224821
              </div>
              <div>
                Week Days : 9:30AM-7:30PM
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          {/* Policy Links */}
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            {['Privacy Policy', 'Terms and Conditions', 'Cancellation and Refund', 'Shipping and Delivery'].map((policy) => (
              <a
                key={policy}
                href="#"
                className="text-gray-300 hover:text-white text-sm transition-colors"
              >
                {policy}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-300 text-sm">
            ©All Rights Reserved. 2025 JET
          </div>
        </div>
      </div>

      {/* Chat Button */}

    </footer>
  );
};

export default JetSkillsFooter;