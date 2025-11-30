import React, { useState } from 'react';
import { Phone, MapPin, MessageCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interested: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Your message has been sent successfully!');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-[#e5e5e5] p-8 flex items-center justify-center">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-14">

        {/* Contact Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Get in Touch</h2>
          <p className="text-gray-500 text-sm mb-8">
            We'd love to hear from you! Whether you have a question, feedback, or want to discuss a project, fill out the form below and we'll get back to you promptly.
          </p>

          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full border-b-2 border-gray-800 focus:border-orange-500 outline-none py-2 transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full border-b-2 border-gray-800 focus:border-orange-500 outline-none py-2 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Interested In
                </label>
                <select
                  name="interested"
                  value={formData.interested}
                  onChange={handleChange}
                  className="w-full border-b-2 border-gray-800 focus:border-orange-500 outline-none py-2 bg-white transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Select a service</option>
                  <option value="webDevelopment">Web Development</option>
                  <option value="mobileApp">Mobile App Development</option>
                  <option value="dataAnalysis">Data Analysis</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full border-b-2 border-gray-800 focus:border-orange-500 outline-none py-2 transition-colors"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Write your message here..."
                className="w-full border-b-2 border-gray-800 focus:border-orange-500 outline-none py-2 resize-none transition-colors"
              ></textarea>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                className="bg-gray-900 text-white px-8 py-3 rounded hover:bg-gray-800 transition-colors font-medium"
              >
                → Submit
              </button>
            </div>
          </div>
        </div>

        {/* Single Contact Info Card */}
        <div className="bg-[#e5e5e5] rounded-lg p-8">
          {/* Call Us Section */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Call Us</h3>
            <p className="text-gray-500 text-sm mb-4">
              Have questions? Our team is ready to assist you. Call us anytime during business hours.
            </p>
            <div className="flex items-center text-orange-500">
              <Phone className="w-5 h-5 mr-3" />
              <span className="font-semibold">04328-224821 / +91 4238 224821</span>
            </div>
          </div>

          {/* Visit Us Section */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Visit Us</h3>
            <p className="text-gray-500 text-sm mb-4">
              Drop by our office to discuss your project or meet the team in person. We love face-to-face conversations!
            </p>
            <div className="flex items-center text-orange-500">
              <MapPin className="w-5 h-5 mr-3 flex-shrink-0" />
              <span className="font-semibold">NO: 140/2B2, Second Floor, Thuraimangalam, Perambalur-621220,</span>
            </div>
          </div>

          {/* Live Chat Section */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Live Chat</h3>
            <p className="text-gray-500 text-sm mb-4">
              Need instant help? Start a live chat with one of our support agents and get immediate assistance.
            </p>
            <div className="flex items-center text-orange-500 cursor-pointer hover:text-orange-600 transition-colors">
              <MessageCircle className="w-5 h-5 mr-3" />
              <span className="font-semibold">Start Chat</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
