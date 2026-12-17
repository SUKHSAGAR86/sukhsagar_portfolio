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




'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { educationData, certificationsData } from '@/data/portfolioData';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle, Sparkles } from 'lucide-react';

export default function Education() {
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
            Postgraduate computer applications degree combined with specialized professional training in React.js and Prompt Engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-start">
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
                {String(educationData.length).padStart(2, '0')}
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

                  <div className="relative overflow-hidden bg-gradient-to-br from-surface-1 to-surface-1/60 border border-borderSubtle border-l-4 border-l-accent rounded-2xl p-6 sm:p-8 hover:border-borderHover hover:border-l-accent hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                    {/* Corner glow */}
                    <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-accent/10 blur-2xl group-hover:bg-accent/20 transition-colors" />

                    <div className="relative">
                      <div className="inline-flex items-center gap-1.5 font-mono text-xs text-accent bg-accent/15 border border-accent/20 px-3 py-1 rounded-full mb-4">
                        <Calendar size={13} />
                        <span>{edu.period}</span>
                      </div>

                      <h4 className="font-headline text-xl font-bold text-light mb-1.5 leading-snug">
                        {edu.degree}
                      </h4>

                      <div className="text-sm font-semibold text-light-dim mb-2">
                        {edu.institution}
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-xs text-muted mb-4">
                        <MapPin size={13} className="text-accent" />
                        <span>{edu.location}</span>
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

          {/* Right Column: Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-borderSubtle">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint/15 border border-mint/25">
                <Award size={20} className="text-mint" />
              </div>
              <h3 className="font-headline text-xl font-bold text-light tracking-tight">
                Professional Certifications
              </h3>
              <span className="ml-auto font-mono text-xs text-mint bg-mint/15 px-2.5 py-1 rounded-full">
                {String(certificationsData.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-col gap-6">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="group relative overflow-hidden bg-gradient-to-br from-surface-1 to-surface-1/60 border border-borderSubtle border-l-4 border-l-mint rounded-2xl p-6 sm:p-8 hover:border-borderHover hover:border-l-mint hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
                >
                  {/* Corner glow */}
                  <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-mint/10 blur-2xl group-hover:bg-mint/20 transition-colors" />

                  {/* Big faded index number */}
                  <span className="pointer-events-none absolute top-3 right-5 font-headline text-6xl font-extrabold text-light/5 select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="relative">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="font-mono text-xs text-mint uppercase tracking-wider font-semibold">
                        {cert.issuer}
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-muted bg-surface-1 border border-borderSubtle px-2.5 py-0.5 rounded-full">
                        <Calendar size={11} />
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="font-headline text-lg font-bold text-light mb-2 leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed mb-5">
                      {cert.description}
                    </p>

                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-mint bg-mint/10 border border-mint/20 px-3 py-1 rounded-full">
                      <CheckCircle size={14} />
                      <span>Verified Credential</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}