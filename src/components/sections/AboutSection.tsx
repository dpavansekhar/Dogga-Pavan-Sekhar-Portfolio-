"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { personalInfo, education, stats } from "@/data/portfolio";
import CountUp from "react-countup";

function StatCard({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <div ref={ref} className="glass rounded-xl p-4 text-center border border-white/5">
      <div className="text-2xl font-bold gradient-text">
        {inView ? (
          <CountUp
            end={value}
            decimals={value % 1 !== 0 ? 2 : 0}
            duration={2}
            suffix={suffix}
          />
        ) : (
          "0"
        )}
      </div>
      <div className="text-xs text-white/40 mt-1">{label}</div>
    </div>
  );
}

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-pad relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Section header */}
          <div className="mb-14">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              01 / About
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Who I Am
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: bio */}
            <div>
              <p className="text-white/60 leading-relaxed mb-4">
                I&apos;m an <span className="text-white font-medium">AI & Machine Learning Engineer</span> with
                a strong foundation in deep learning, NLP, and computer vision. Currently in my final year of
                B.Tech in Computer Science Engineering (AI & ML) at Manav Rachna University with a CGPA of 9.13.
              </p>
              <p className="text-white/60 leading-relaxed mb-4">
                I&apos;ve completed <span className="text-white font-medium">5 industry internships</span> spanning
                healthcare AI, NLP chatbots, medical imaging, and enterprise solutions engineering — giving me a
                rare blend of research depth and production experience.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                I&apos;m passionate about <span className="text-white font-medium">Generative AI, LLMs, and
                intelligent automation</span> — building systems that make a real-world impact.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <StatCard key={s.label} {...s} />
                ))}
              </div>
            </div>

            {/* Right: Education timeline */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <GraduationCap size={18} className="text-indigo-400" />
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className={`glass rounded-xl p-4 border card-hover ${
                      edu.highlight
                        ? "border-indigo-500/20 bg-indigo-500/5"
                        : "border-white/5"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{edu.icon}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-white leading-tight">
                          {edu.degree}
                        </h4>
                        <p className="text-xs text-white/50 mt-0.5">{edu.institution}</p>
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <span className="flex items-center gap-1 text-xs text-white/30">
                            <MapPin size={10} />
                            {edu.location}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-white/30">
                            <Calendar size={10} />
                            {edu.duration}
                          </span>
                          <span className="text-xs font-mono text-emerald-400">{edu.score}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Tech focus tags */}
              <div className="mt-8">
                <p className="text-xs text-white/30 mb-3 font-mono">Core Focus Areas</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python", "Deep Learning", "NLP", "Computer Vision",
                    "LLMs", "Generative AI", "REST APIs", "Data Pipelines",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
