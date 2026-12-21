
'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { personalInfo } from '@/data/portfolioData';
import { ArrowRight, FileText, MapPin, Briefcase, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen pt-28 pb-16 flex items-center relative overflow-hidden" id="hero">
      {/* Soft background glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-mint/10 blur-3xl" />

      <div className="max-w-wide mx-auto px-5 sm:px-7 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          {/* Left: Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            {/* Role badge */}
            <div className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-mint/10 border border-mint/25 text-mint font-mono text-xs font-semibold tracking-wide mb-6">
              <span className="h-2 w-2 rounded-full bg-mint" />
              <span>Full Stack Developer · MERN</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl font-headline font-extrabold tracking-tight leading-[1.1] text-light mb-6">
      Building reliable, scalable{' '}
<span className="bg-gradient-to-r from-accent to-mint bg-clip-text text-transparent">
  web applications
</span>{' '}
that people use every day.
            </h1>




            {/* Bio */}
        <p className="text-base sm:text-lg text-light-dim leading-relaxed max-w-2xl mb-8">
  Hi, I&apos;m <strong className="text-light font-semibold">{personalInfo.name}</strong>. I have 2+ years of
  experience building web applications with{' '}
  <span className="text-accent font-medium">React.js, Next.js, Node.js and Express</span>, backed by
  MSSQL and PostgreSQL. I&apos;ve worked on government projects with NIC (MeitY), including a live portal
  for the Department of Public Relations, Chhattisgarh, now serving 1000+ daily visitors.
</p>

            {/* Buttons */}
            <div className="flex items-center gap-4 flex-wrap mb-12">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-headline font-bold text-sm sm:text-base bg-light text-dark hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(242,240,233,0.3)] transition-all"
              >
                <span>View Projects</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-headline font-semibold text-sm sm:text-base bg-surface-2 text-light border border-borderSubtle hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all"
              >
                <FileText size={18} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-borderSubtle">
              {personalInfo.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <div className="font-headline text-2xl sm:text-3xl font-extrabold text-accent leading-tight">
                    {stat.value}
                  </div>
                  <div className="font-headline text-sm font-semibold text-light">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Photo card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-[420px] group">
              {/* Gradient frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent/60 via-transparent to-mint/60 opacity-70 blur-sm group-hover:opacity-100 transition-opacity" />

              <div className="relative rounded-3xl bg-surface-1 border border-borderSubtle p-3 shadow-2xl">
                <div className="relative w-full aspect-[1/1.15] rounded-2xl overflow-hidden bg-surface-2">
                  <Image
                    src={personalInfo.avatarImage}
                    alt={`${personalInfo.name}, Full Stack Developer`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Info chips */}
                <div className="absolute -bottom-5 left-6 right-6 flex items-center justify-between gap-3 bg-dark/90 backdrop-blur-md border border-borderSubtle rounded-2xl px-4 py-3 shadow-xl">
                  <div className="flex items-center gap-2 text-light text-sm font-headline font-semibold">
                    <Briefcase size={16} className="text-accent" />
                    <span>2+ Years Experience</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-muted">
                    <MapPin size={14} className="text-mint" />
                    <span>Raipur, India</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-borderSubtle text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <ArrowDown size={18} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}