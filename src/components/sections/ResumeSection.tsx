"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Download, CheckCircle, FileText } from "lucide-react";

const atsFeatures = [
  "ATS Friendly Format",
  "Keyword Optimized",
  "Clean Typography",
  "Recruiter Reviewed",
];

export default function ResumeSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="resume" className="section-pad relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-14">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              07 / Resume
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              My Resume
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          <div className="glass rounded-2xl p-8 border border-white/5 text-center">
            {/* Floating paper */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 mb-6"
            >
              <FileText size={40} className="text-indigo-400" />
            </motion.div>

            <h3 className="text-2xl font-bold text-white mb-2">
              Dogga Pavan Sekhar
            </h3>
            <p className="text-white/50 mb-6">AI Engineer & Machine Learning Engineer</p>

            {/* ATS badges */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {atsFeatures.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-emerald-500/20"
                >
                  <CheckCircle size={12} className="text-emerald-400" />
                  <span className="text-xs text-emerald-300">{f}</span>
                </div>
              ))}
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
            >
              <Download size={16} />
              Download Resume (PDF)
            </a>

            <p className="text-xs text-white/25 mt-4">
              Last updated · June 2026
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
