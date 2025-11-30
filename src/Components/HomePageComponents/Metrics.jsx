import React from 'react';
import bgImage from '/src/assets/metricsBg.png';

export default function Metrics() {
  return (
    <div
      className="bg-gray-200 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-cover bg-no-repeat bg-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundPosition: 'center',
      }}
    >
      <div className="relative w-full max-w-4xl">
        
        {/* Mobile & Tablet Design */}
        <div className="block lg:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            
            {/* Trained - Mobile/Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-3 bg-orange-100 border-2 border-indigo-900 rounded-full pl-3 pr-6 sm:pr-16 py-3 shadow-lg opacity-90 w-full max-w-xs sm:max-w-none">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-bold text-indigo-900">24077</span>
                  <span className="text-sm sm:text-lg font-semibold text-indigo-900">TRAINED</span>
                </div>
              </div>
            </div>

            {/* Placed - Mobile/Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-3 bg-orange-100 border-2 border-indigo-900 rounded-full pl-3 pr-6 sm:pr-16 py-3 shadow-lg opacity-90 w-full max-w-xs sm:max-w-none">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-bold text-indigo-900">19262</span>
                  <span className="text-sm sm:text-lg font-semibold text-indigo-900">PLACED</span>
                </div>
              </div>
            </div>

            {/* Company Tie-ups - Mobile/Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-3 bg-orange-100 border-2 border-indigo-900 rounded-full pl-3 pr-4 sm:pr-6 py-3 shadow-lg opacity-90 w-full max-w-xs sm:max-w-none">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-bold text-indigo-900">110</span>
                  <span className="text-xs sm:text-lg font-semibold text-indigo-900 leading-tight">COMPANY TIE-UPS</span>
                </div>
              </div>
            </div>

            {/* Team Strength - Mobile/Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-3 bg-orange-100 border-2 border-indigo-900 rounded-full pl-3 pr-4 sm:pr-6 py-3 shadow-lg opacity-90 w-full max-w-xs sm:max-w-none">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-bold text-indigo-900">250</span>
                  <span className="text-xs sm:text-lg font-semibold text-indigo-900 leading-tight">TEAM STRENGTH</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Desktop Design */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-2 gap-16 relative">
            
            {/* Top Left - Trained */}
            <div className="relative flex justify-start items-center pt-8">
              <div className="flex items-center gap-3 bg-orange-100 border-2 border-indigo-900 opacity-80 rounded-full pl-2 pr-16 py-2 shadow-lg">
                <div className="w-14 h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-indigo-900">24077</span>
                  <span className="text-lg font-semibold text-indigo-900">TRAINED</span>
                </div>
              </div>
            </div>

            {/* Top Right - Placed */}
            <div className="relative flex justify-end items-center mr-28 pt-8">
              <div className="flex items-center gap-3 bg-orange-100 border-2 border-indigo-900 rounded-full pl-2 pr-16 py-2 shadow-lg opacity-80">
                <div className="w-14 h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-indigo-900">19262</span>
                  <span className="text-lg font-semibold text-indigo-900">PLACED</span>
                </div>
              </div>
            </div>

            {/* Bottom Left - Company Tie-ups */}
            <div className="relative flex justify-center items-center pb-8">
              <div className="flex items-center gap-3 opacity-80 bg-orange-100 border-2 border-indigo-900 rounded-full pl-2 pr-6 py-2 shadow-lg">
                <div className="w-14 h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-indigo-900">110</span>
                  <span className="text-lg font-semibold text-indigo-900">COMPANY TIE-UPS</span>
                </div>
              </div>
            </div>

            {/* Bottom Right - Team Strength */}
            <div className="relative flex justify-center items-center pb-8">
              <div className="flex items-center opacity-80 gap-3 -mr-20 bg-orange-100 border-2 border-indigo-900 rounded-full pl-2 pr-6 py-2 shadow-lg">
                <div className="w-14 h-14 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-indigo-900">250</span>
                  <span className="text-lg font-semibold text-indigo-900">TEAM STRENGTH</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Tablet-Only Design (768px - 1023px) */}
        <div className="hidden md:block lg:hidden">
          <div className="grid grid-cols-2 gap-8">
            
            {/* Trained - Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-4 bg-orange-100 border-2 border-indigo-900 rounded-full pl-4 pr-12 py-4 shadow-lg opacity-90 w-full max-w-sm">
                <div className="w-16 h-16 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-indigo-900">24077</span>
                  <span className="text-lg font-semibold text-indigo-900">TRAINED</span>
                </div>
              </div>
            </div>

            {/* Placed - Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-4 bg-orange-100 border-2 border-indigo-900 rounded-full pl-4 pr-12 py-4 shadow-lg opacity-90 w-full max-w-sm">
                <div className="w-16 h-16 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-indigo-900">19262</span>
                  <span className="text-lg font-semibold text-indigo-900">PLACED</span>
                </div>
              </div>
            </div>

            {/* Company Tie-ups - Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-4 bg-orange-100 border-2 border-indigo-900 rounded-full pl-4 pr-8 py-4 shadow-lg opacity-90 w-full max-w-sm">
                <div className="w-16 h-16 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-indigo-900">110</span>
                  <span className="text-base font-semibold text-indigo-900 leading-tight">COMPANY TIE-UPS</span>
                </div>
              </div>
            </div>

            {/* Team Strength - Tablet */}
            <div className="flex justify-center">
              <div className="flex items-center gap-4 bg-orange-100 border-2 border-indigo-900 rounded-full pl-4 pr-8 py-4 shadow-lg opacity-90 w-full max-w-sm">
                <div className="w-16 h-16 rounded-full bg-orange-600 flex-shrink-0"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-indigo-900">250</span>
                  <span className="text-base font-semibold text-indigo-900 leading-tight">TEAM STRENGTH</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}