"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, MapPin, Calendar, ChevronDown } from "lucide-react";
import { experience } from "@/data/portfolio";

export default function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [expanded, setExpanded] = useState<string | null>("ivp");

  return (
    <section id="experience" className="section-pad relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Header */}
          <div className="mb-14">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              03 / Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Work Experience
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/40 via-violet-500/20 to-transparent" />

            <div className="space-y-4">
              {experience.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="pl-12 relative"
                >
                  {/* Dot */}
                  <div
                    className="absolute left-2.5 top-5 w-3 h-3 rounded-full border-2 border-background"
                    style={{ background: job.color }}
                  />

                  {/* Card */}
                  <div
                    className="glass rounded-2xl border border-white/5 overflow-hidden card-hover cursor-pointer"
                    onClick={() => setExpanded(expanded === job.id ? null : job.id)}
                  >
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-base font-semibold text-white">{job.role}</h3>
                            <span
                              className="text-xs px-2 py-0.5 rounded-full"
                              style={{ background: `${job.color}20`, color: job.color }}
                            >
                              {job.type}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <Briefcase size={12} className="text-white/30" />
                            <span className="text-sm text-white/60">{job.company}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-2 flex-wrap">
                            <span className="flex items-center gap-1 text-xs text-white/30">
                              <Calendar size={10} />
                              {job.duration}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-white/30">
                              <MapPin size={10} />
                              {job.location}
                            </span>
                          </div>
                        </div>
                        <ChevronDown
                          size={16}
                          className={`text-white/30 transition-transform flex-shrink-0 mt-1 ${
                            expanded === job.id ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      {/* Tech pills */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {job.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/40"
                          >
                            {t}
                          </span>
                        ))}
                        {job.tech.length > 4 && (
                          <span className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/30">
                            +{job.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Expanded */}
                    <AnimatePresence>
                      {expanded === job.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div
                            className="px-5 pb-5 border-t border-white/5 pt-4"
                            style={{ background: `${job.color}05` }}
                          >
                            <p className="text-sm text-white/60 mb-4 leading-relaxed">
                              {job.description}
                            </p>
                            <ul className="space-y-2">
                              {job.responsibilities.map((r, ri) => (
                                <li key={ri} className="flex items-start gap-2 text-sm text-white/50">
                                  <span style={{ color: job.color }} className="mt-1.5 text-xs">▸</span>
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
