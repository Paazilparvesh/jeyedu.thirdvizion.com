import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import slider1 from "/src/assets/HeroSliderImg/1.webp";
import slider2 from "/src/assets/HeroSliderImg/2.webp";
import slider3 from "/src/assets/HeroSliderImg/3.webp";
import slider4 from "/src/assets/HeroSliderImg/4.webp";
import slider5 from "/src/assets/HeroSliderImg/5.webp";

const images = [slider1, slider2, slider3, slider4, slider5];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const direction = useRef(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    direction.current = 1;
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    direction.current = -1;
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full h-[40vh] md:h-[70vh] overflow-hidden select-none -mb-10">
      <AnimatePresence initial={false} custom={direction.current}>
        <motion.img
          key={current}
          src={images[current]}
          alt="slide"
          className="absolute top-0 md:top-7 left-0 w-full h-full object-contain"

          custom={direction.current}
          initial={{ x: direction.current === 1 ? 200 : -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: direction.current === 1 ? -200 : 200, opacity: 0 }}
          transition={{ duration: 0.8 }}

          /* ✅ Keep drag but disable manual slide switching */
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.9}

          /* ❌ Drag does nothing (no next/prev logic) */
          onDragEnd={() => { }}
        />
      </AnimatePresence>

      {/* Arrows */}
      {/* <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/40 text-black p-3 rounded-full hover:bg-white/60"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/40 text-black p-3 rounded-full hover:bg-white/60"
      >
        ❯
      </button> */}

      {/* Dots */}
      <div className="absolute bottom-5 w-full flex justify-center gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              direction.current = index > current ? 1 : -1;
              setCurrent(index);
            }}
            className={`w-3 h-3 rounded-full transition-all ${current === index ? "bg-black" : "bg-black/40"
              }`}
          />
        ))}
      </div>
    </div>
  );
}
