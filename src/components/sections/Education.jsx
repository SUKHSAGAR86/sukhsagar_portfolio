// 'use client';

// import React from 'react';
// import { motion } from 'framer-motion';
// import { educationData, certificationsData } from '@/data/portfolioData';
// import { GraduationCap, Award, Calendar, MapPin, CheckCircle, Sparkles } from 'lucide-react';

// export default function Education() {
//   return (
//     <section className="py-24 sm:py-28 relative" id="education">
//       <div className="max-w-content mx-auto px-5 sm:px-7">
//         {/* Section Header */}
//         <div className="mb-14">
//           <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/25 text-accent font-mono text-xs font-medium tracking-wide mb-4">
//             <Sparkles size={14} />
//             <span>05 // ACADEMICS &amp; CREDENTIALS</span>
//           </div>
//           <h2 className="text-3xl sm:text-5xl font-headline font-extrabold text-light tracking-tight leading-tight mb-4">
//             Academic Grounding &amp; <br />
//             Industry Certifications.
//           </h2>
//           <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
//             Postgraduate computer applications degree combined with specialized professional training in React.js and Prompt Engineering.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
//           {/* Left Column: Formal Degrees */}
//           <div className="">
//             <div className="flex items-center gap-3 mb-8 pb-4 border-b border-borderSubtle">
//               <GraduationCap size={22} className="text-accent" />
//               <h3 className="font-headline text-xl font-bold text-light tracking-tight">Formal Academic Qualifications</h3>
//             </div>

//             <div className="flex flex-col gap-6">
//               {educationData.map((edu, idx) => (
//                 <motion.div
//                   key={edu.id}
//                   initial={{ opacity: 0, y: 15 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4, delay: idx * 0.1 }}
//                   className="bg-surface-1 border border-borderSubtle rounded-2xl p-6 sm:p-8 hover:border-borderHover hover:-translate-y-0.5 hover:shadow-xl transition-all"
//                 >
//                   <div className=" items-center gap-1.5 font-mono text-xs text-accent bg-accent/15 px-3 py-1 rounded-full mb-4">
//                     <Calendar size={13} />
//                     <span>{edu.period}</span>
//                   </div>

//                   <h4 className="font-headline text-xl font-bold text-light mb-1.5 leading-snug">
//                     {edu.degree}
//                   </h4>

//                   <div className="text-sm font-semibold text-light-dim mb-1">
//                     {edu.institution}
//                   </div>

//                   <div className="flex items-center gap-1.5 font-mono text-xs text-muted mb-4">
//                     <MapPin size={13} />
//                     <span>{edu.location}</span>
//                   </div>

//                   {edu.details && (
//                     <p className="text-xs sm:text-sm text-muted leading-relaxed">
//                       {edu.details}
//                     </p>
//                   )}
//                 </motion.div>
//               ))}
//             </div>
//           </div>

//           {/* Right Column: Certifications */}

//         </div>
//         <div className="flex flex-col">
//             <div className="flex items-center gap-3 mb-8 pb-4 border-b border-borderSubtle">
//               <Award size={22} className="text-mint" />
//               <h3 className="font-headline text-xl font-bold text-light tracking-tight">Professional Certifications</h3>
//             </div>

//             <div className="flex flex-col gap-6">
//               {certificationsData.map((cert, idx) => (
//                 <motion.div
//                   key={cert.id}
//                   initial={{ opacity: 0, y: 15 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4, delay: idx * 0.1 }}
//                   className="bg-surface-1 border border-borderSubtle rounded-2xl p-6 sm:p-8 hover:border-borderHover hover:-translate-y-0.5 hover:shadow-xl transition-all"
//                 >
//                   <div className="flex items-center justify-between gap-2 mb-3">
//                     <div className="font-mono text-xs text-mint uppercase tracking-wider font-semibold">
//                       {cert.issuer}
//                     </div>
//                     <span className="font-mono text-[0.72rem] text-muted">{cert.date}</span>
//                   </div>

//                   <h4 className="font-headline text-lg font-bold text-light mb-2 leading-snug">
//                     {cert.title}
//                   </h4>
//                   <p className="text-xs sm:text-sm text-muted leading-relaxed mb-5">
//                     {cert.description}
//                   </p>

//                   <div className="flex items-center gap-1.5 font-mono text-xs text-mint">
//                     <CheckCircle size={14} className="text-mint" />
//                     <span>Verified Credential</span>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { educationData, certificationsData } from "@/data/portfolioData";
import {
  GraduationCap,
  BadgeCheck,
  Calendar,
  MapPin,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function Education() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };

    if (selectedCert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section className="py-24 sm:py-28 relative overflow-hidden" id="education">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-24 h-80 w-80 rounded-full bg-mint/10 blur-3xl" />

      <div className="max-w-content mx-auto px-5 sm:px-7 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/25 text-accent font-mono text-xs font-medium tracking-wide mb-4">
            <Sparkles size={14} />
            <span>05 // ACADEMICS &amp; CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-headline font-extrabold text-light tracking-tight leading-tight mb-4">
            Academic Grounding &amp; <br />
            <span className="bg-gradient-to-r from-accent to-mint bg-clip-text text-transparent">
              Industry Certifications.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            Postgraduate computer applications degree combined with specialized
            professional training in React.js and Prompt Engineering.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16">
          {/* Left Column: Formal Degrees */}
          <div>
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-borderSubtle">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 border border-accent/25">
                <GraduationCap size={20} className="text-accent" />
              </div>
              <h3 className="font-headline text-xl font-bold text-light tracking-tight">
                Formal Academic Qualifications
              </h3>
              <span className="ml-auto font-mono text-xs text-accent bg-accent/15 px-2.5 py-1 rounded-full">
                {String(educationData.length).padStart(2, "0")}
              </span>
            </div>

            {/* Timeline */}
            <div className="relative pl-8 flex flex-col gap-6 before:content-[''] before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-accent before:via-accent/40 before:to-transparent">
              {educationData.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <span className="absolute -left-8 top-8 flex h-6 w-6 items-center justify-center rounded-full bg-surface-1 border-2 border-accent shadow-[0_0_12px_rgba(99,102,241,0.5)]">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </span>

                  <div className="relative overflow-hidden bg-gradient-to-br from-surface-1 to-surface-1/60 border border-borderSubtle border-l-4 border-l-accent rounded-2xl p-5 sm:p-8 hover:border-borderHover hover:border-l-accent hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                    {/* Corner glow */}
                    <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-accent/10 blur-2xl group-hover:bg-accent/20 transition-colors" />

                    <div className="relative">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-4 mb-4">
                        {/* Mobile: Logo left + Period right | Desktop: Logo left */}
                        <div className="flex items-center justify-between gap-3 sm:block sm:shrink-0">
                          {edu.logo && (
                            <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white border border-borderSubtle p-1.5 shadow-sm shrink-0 overflow-hidden flex items-center justify-center">
                              <Image
                                src={edu.logo}
                                alt={`${edu.institution} logo`}
                                width={64}
                                height={64}
                                unoptimized
                                className="w-full h-full object-contain"
                              />
                            </div>
                          )}

                          <div className="inline-flex sm:hidden shrink-0 items-center gap-1.5 font-mono text-xs text-accent bg-accent/15 border border-accent/20 px-3 py-1 rounded-full">
                            <Calendar size={13} />
                            <span>{edu.period}</span>
                          </div>
                        </div>

                        <div className="flex w-full items-start justify-between gap-3 min-w-0">
                          {/* Education Details */}
                          <div className="min-w-0 flex-1">
                            <h4 className="font-headline text-lg sm:text-xl font-bold text-light mb-1 leading-snug">
                              {edu.degree}
                            </h4>

                            <div className="text-sm font-semibold text-light-dim mb-1.5">
                              {edu.institution}
                            </div>

                            <div className="flex items-center gap-1.5 font-mono text-xs text-muted">
                              <MapPin
                                size={13}
                                className="text-accent shrink-0"
                              />
                              <span>{edu.location}</span>
                            </div>
                          </div>

                          {/* Desktop: Period on right */}
                          <div className="hidden sm:inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-accent bg-accent/15 border border-accent/20 px-3 py-1 rounded-full">
                            <Calendar size={13} />
                            <span>{edu.period}</span>
                          </div>
                        </div>
                      </div>

                      {edu.details && (
                        <p className="text-xs sm:text-sm text-muted leading-relaxed pt-4 border-t border-borderSubtle">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Section (Below Education) */}
          <div>
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-borderSubtle">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 border border-accent/25">
                <BadgeCheck size={22} className="text-accent" />
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-bold text-light tracking-tight">
                Certifications
              </h3>
              <span className="ml-auto font-mono text-xs text-accent bg-accent/15 px-2.5 py-1 rounded-full">
                {String(certificationsData.length).padStart(2, "0")}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
              {certificationsData.map((cert, idx) => (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  aria-label={`View ${cert.title} certificate`}
                  className="group text-left bg-surface-1 border border-borderSubtle rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:border-borderHover hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-[0_14px_32px_rgba(0,0,0,0.45),0_0_24px_rgba(166,184,255,0.12)] focus:outline-none focus:ring-2 focus:ring-accent/60 transition-all duration-300"
                >
                  {/* Certificate Image Thumbnail */}
                  <div className="relative w-full aspect-[4/3] bg-white flex items-center justify-center overflow-hidden">
                    {cert.image ? (
                      <>
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/25 transition-colors duration-300 flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3.5 py-1.5 rounded-full bg-dark/85 text-light font-mono text-[0.7rem] font-medium backdrop-blur-sm shadow-lg">
                            {cert.fileType === "pdf"
                              ? "View PDF"
                              : "View Image"}
                          </span>
                        </div>
                      </>
                    ) : (
                      <span className="text-xs sm:text-sm font-medium text-[#475569] select-none">
                        Certificate image
                      </span>
                    )}
                  </div>

                  {/* Certificate Details */}
                  <div className="p-3.5 sm:p-5 flex flex-col flex-grow justify-between gap-1.5 sm:gap-2 w-full">
                    <h4 className="font-headline text-xs sm:text-[0.98rem] font-bold text-light group-hover:text-accent transition-colors leading-snug">
                      {cert.title}
                    </h4>
                    <span className="font-mono text-[0.68rem] sm:text-xs text-accent font-medium">
                      {cert.date}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-dark/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="w-full max-w-4xl max-h-[90vh] bg-surface-1 border border-borderSubtle rounded-2xl overflow-hidden flex flex-col shadow-[0_25px_70px_rgba(0,0,0,0.75)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-5 py-4 sm:px-6 border-b border-borderSubtle flex items-start sm:items-center justify-between gap-4 bg-surface-1">
                <div className="min-w-0">
                  <h4 className="font-headline text-base sm:text-lg font-bold text-light leading-tight truncate">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted mt-0.5 truncate">
                    {[
                      selectedCert.issuer,
                      selectedCert.credentialId
                        ? `Credential ID: ${selectedCert.credentialId}`
                        : null,
                      selectedCert.date,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={encodeURI(selectedCert.file)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-borderSubtle text-xs sm:text-sm font-medium text-light-dim hover:text-accent hover:border-borderHover hover:bg-surface-2 transition-colors"
                    title={
                      selectedCert.fileType === "pdf"
                        ? "Open PDF in new tab"
                        : "Open image in new tab"
                    }
                  >
                    <ExternalLink size={14} />
                    <span className="hidden sm:inline">
                      {selectedCert.fileType === "pdf"
                        ? "Open PDF"
                        : "Open Image"}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="px-4 py-1.5 rounded-full border border-borderSubtle text-xs sm:text-sm font-medium text-light hover:border-borderHover hover:bg-surface-2 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Modal Body: Full PDF or Full Image */}
              <div className="flex-1 overflow-auto bg-[#E5E9F0] flex items-center justify-center p-2 sm:p-4">
                {selectedCert.fileType === "pdf" ? (
                  <iframe
                    src={`${encodeURI(selectedCert.file)}#toolbar=1&view=FitH`}
                    title={selectedCert.title}
                    className="w-full h-[70vh] sm:h-[74vh] rounded-lg bg-white border-0 shadow-inner"
                  />
                ) : (
                  <Image
                    src={selectedCert.file}
                    alt={selectedCert.title}
                    width={1400}
                    height={1000}
                    unoptimized
                    className="max-w-full max-h-[74vh] w-auto h-auto object-contain rounded-lg shadow-md bg-white"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
