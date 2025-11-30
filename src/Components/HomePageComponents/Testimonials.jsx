import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: "I learnt many new things from JET Skills. They had very advanced lab equipments which gave me the knowledge about the latest technologies in beautician course. Thanks to JET, I am skilled beautician!",
      name: "SUBITHA",
      time: "1 week ago",
      image: "https://i.pravatar.cc/150?img=12"
    },
    {
      text: "My graduation degree took me nowhere in life. So I did my certification course in Accounts assistant using Tally and got very good placement. Thanks to JET, I am Skilled Accounts Professional!",
      name: "SARANYA",
      time: "10 days ago",
      image: "https://i.pravatar.cc/150?img=45"
    },
    {
      text: "Visited EO store. Product quality is good, especially welds. Took a small test ride in parking area. Very satisfied with customization.",
      name: "Peter",
      time: "2 weeks ago",
      image: "https://i.pravatar.cc/150?img=33"
    },
    {
      text: "Smooth delivery experience, and the team explained everything clearly. The bike performance is too good!",
      name: "Ajay",
      time: "3 weeks ago",
      image: "https://i.pravatar.cc/150?img=55"
    },
    {
      text: "Amazing customer support. They really care about your riding comfort and safety. Excellent build.",
      name: "Meera",
      time: "1 month ago",
      image: "https://i.pravatar.cc/150?img=22"
    },
    {
      text: "Affordable and premium quality. I loved the ride quality and battery performance.",
      name: "Arun",
      time: "1 month ago",
      image: "https://i.pravatar.cc/150?img=14"
    }
  ];

  const nextSlide = () => {
    if (currentIndex < testimonials.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 md:p-8 lg:p-12">
      
      {/* Mobile & Tablet Layout */}
      <div className="block lg:hidden">
        {/* Header Section */}
        <div className="text-center mb-6">
          <svg
            className="w-12 h-12 sm:w-14 sm:h-14 text-orange-300 mx-auto mb-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
          </svg>
          
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">
            What our Students are saying
          </h3>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-600 hover:border-indigo-500 hover:text-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentIndex === index 
                      ? "bg-indigo-500 w-6" 
                      : "bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              disabled={currentIndex === testimonials.length - 1}
              className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-600 hover:border-indigo-500 hover:text-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Single Card Slider */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 px-2"
              >
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 shadow-md">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-indigo-500 text-indigo-500"
                      />
                    ))}
                  </div>

                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-indigo-100">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ring-2 ring-indigo-200"
                    />
                    <div>
                      <h4 className="text-gray-900 font-semibold text-base sm:text-lg">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-500 text-sm">{testimonial.time}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Layout (unchanged) */}
      <div className="hidden lg:flex gap-10">
        {/* Left Side Sticky Section */}
        <div className="sticky top-20 flex flex-col items-center pt-4 h-fit">
          <svg
            className="w-16 h-16 text-orange-300"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
          </svg>

          <div className="flex flex-col items-center mt-4">
            <h3 className="text-lg font-medium text-gray-900 mb-2">What our</h3>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              customers are
            </h3>
            <h3 className="text-lg font-medium text-gray-900 mb-6">saying</h3>

            <div className="flex gap-4">
              <button
                onClick={prevSlide}
                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="w-24 h-px bg-gray-300 self-center"></div>

              <button
                onClick={nextSlide}
                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Slider Section */}
        <div className="flex-1 overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3)}%)`
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-6 flex flex-col min-w-[33.33%]"
              >
                <p className="text-gray-700 text-sm leading-relaxed mb-6 flex-1">
                  {testimonial.text}
                </p>

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-indigo-500 text-indigo-500"
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-gray-900 font-medium text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-500 text-xs">{testimonial.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}