'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsList } from '@/data/portfolioData';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Security', 'Tools & AI'];

  const filteredSkills =
    activeCategory === 'All'
      ? skillsList
      : skillsList.filter((skill) => skill.category === activeCategory);

  return (
    <section className="py-24 sm:py-28 relative" id="skills">
      <div className="max-w-content mx-auto px-5 sm:px-7">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-9">
          <h2 className="text-3xl sm:text-5xl font-headline font-extrabold text-light tracking-tight leading-tight mb-3">
            Skills and technologies
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Tools and technologies I use to build web applications from frontend to database.
          </p>
        </div>

        {/* Centered Pill Filter Tabs */}
        <div
          className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 mb-10 sm:mb-12"
          role="tablist"
          aria-label="Filter technologies by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-accent text-dark font-semibold shadow-sm dark:shadow-[0_6px_20px_rgba(166,184,255,0.28)]'
                    : 'bg-surface-1 text-light-dim border border-borderSubtle hover:border-borderHover hover:text-light hover:bg-surface-2'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clean Responsive Grid of Technology Cards */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="group bg-surface-1 border border-borderSubtle rounded-2xl px-4 py-6 sm:px-6 sm:py-7 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1 hover:border-borderHover hover:shadow-lg dark:hover:shadow-[0_14px_30px_rgba(0,0,0,0.45),0_0_24px_rgba(166,184,255,0.12)]"
              >
                {/* Technology Logo Image */}
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src={skill.image}
                    alt={`${skill.name} logo`}
                    width={56}
                    height={56}
                    unoptimized
                    className={`w-11 h-11 sm:w-12 sm:h-12 object-contain select-none ${
                      skill.invertDark ? 'dark:invert' : ''
                    }`}
                  />
                </div>

                {/* Technology Name */}
                <h3 className="font-headline text-sm sm:text-base font-bold text-light tracking-tight leading-snug mb-1">
                  {skill.name}
                </h3>

                {/* Category Label */}
                <span className="text-xs sm:text-[0.8rem] font-normal text-muted leading-snug">
                  {skill.note ? `${skill.category} · ${skill.note}` : skill.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
