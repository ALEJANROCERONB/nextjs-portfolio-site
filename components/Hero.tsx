'use client';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0F172A] text-white px-6">
      <motion.div
        className="text-center max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-blue-400 font-mono mb-4">Hello, I'm</p>
        <h1 className="text-5xl font-bold mb-4">Alejandro Cerón</h1>
        <p className="text-xl text-gray-300 mb-8">
          Full-Stack & Mobile Developer · React Native Specialist
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
            View Projects
          </a>
          <a href="#contact" className="border border-white hover:bg-white hover:text-black px-6 py-3 rounded-lg font-semibold transition">
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}
