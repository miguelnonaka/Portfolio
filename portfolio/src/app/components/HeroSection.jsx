"use client";

import { motion } from "framer-motion";

const bubbles = [
  { left: 8, delay: 0.2 },
  { left: 15, delay: 2.1 },
  { left: 23, delay: 1.4 },
  { left: 31, delay: 3.3 },
  { left: 39, delay: 0.8 },
  { left: 47, delay: 4.1 },
  { left: 54, delay: 1.9 },
  { left: 62, delay: 2.8 },
  { left: 70, delay: 0.5 },
  { left: 76, delay: 3.7 },
  { left: 82, delay: 1.1 },
  { left: 88, delay: 4.4 },
  { left: 93, delay: 2.4 },
  { left: 5, delay: 3.9 },
  { left: 66, delay: 1.6 },
];

export default function HeroSection() {
  const scrollToContent = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-b from-sky-400 via-blue-500 to-blue-900">
      <div className="absolute inset-0">
        {bubbles.map((bubble, i) => (
          <div
            key={i}
            className="bubble"
            style={{
              left: `${bubble.left}%`,
              animationDelay: `${bubble.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold"
        >
          Miguel Nonaka
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-xl"
        >
          Desenvolvimento de Software Multiplataforma
        </motion.p>

        <motion.button
          onClick={scrollToContent}
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="mt-16 text-4xl"
        >
          v
        </motion.button>
      </div>
      <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 320">
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,224L80,218.7C160,213,320,203,480,176C640,149,800,107,960,117.3C1120,128,1280,192,1360,224L1440,256L1440,320L0,320Z"
        />
      </svg>
    </section>
  );
}
