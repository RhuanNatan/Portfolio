"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1: 0% to 20% scroll, fades in and out
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Section 2: 30% to 50% scroll
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45], [50, 0, -50]);

  // Section 3: 60% to 80% scroll
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.6, 0.75], [50, 0, -50]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10">
      {/* 
        We use a sticky container that tracks the entire 500vh height.
        Then we show/hide sections inside the sticky viewport based on scrollYProgress.
      */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Section 1: Relocated to avoid covering face and improved for mobile */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col items-start justify-end p-8 pb-32 md:p-24 md:pb-32 text-left"
        >
          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white">
            Rhuan Natan
          </h1>
          <p className="mt-2 text-lg md:text-2xl text-gray-400 font-light">
            Creative Developer.
          </p>
        </motion.div>

        {/* Section 2 */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-0 flex flex-col items-start justify-center p-8 md:p-24 text-left"
        >
          <h2 className="text-3xl md:text-6xl font-bold tracking-tight text-white max-w-2xl">
            I build digital <span className="text-gray-400">experiences</span>.
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-0 flex flex-col items-end justify-center p-8 md:p-24 text-right"
        >
          <h2 className="text-3xl md:text-6xl font-bold tracking-tight text-white max-w-2xl">
            Bridging <span className="text-gray-400">design</span> and <span className="text-gray-400">engineering</span>.
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
