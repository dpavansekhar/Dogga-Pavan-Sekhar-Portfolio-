"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Github, ExternalLink, X, Search } from "lucide-react";
import { projects } from "@/data/portfolio";

const filters = ["All", "AI", "ML", "Computer Vision", "NLP", "Web"];

export default function ProjectsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

  const filtered = projects.filter((p) => {
    const matchFilter =
      activeFilter === "All" || p.category.includes(activeFilter);
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  return (
    <section id="projects" className="section-pad relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Header */}
          <div className="mb-10">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              04 / Projects
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Featured Work
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          {/* Filters + Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activeFilter === f
                      ? "bg-indigo-600 text-white"
                      : "glass text-white/40 hover:text-white/70"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative sm:ml-auto">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="pl-8 pr-4 py-1.5 rounded-lg glass text-xs text-white/70 placeholder-white/20 outline-none border border-white/5 focus:border-indigo-500/30 w-full sm:w-48"
              />
            </div>
          </div>

          {/* Project grid */}
          <div className="grid md:grid-cols-2 gap-5">
            <AnimatePresence>
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  onClick={() => setSelected(project)}
                  className="glass rounded-2xl p-5 border border-white/5 card-hover cursor-pointer group"
                >
                  {/* Top */}
                  <div className={`w-full h-24 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-4`}>
                    <span className="text-4xl">{project.icon}</span>
                  </div>

                  {/* Content */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-white/40">{project.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                    {"stars" in project && project.stars && (
                      <span className="text-xs px-2 py-0.5 rounded-md bg-yellow-500/10 text-yellow-400 border border-yellow-500/15">
                        ⭐ {project.stars}
                      </span>
                    )}
                    {"demo" in project && project.demo && (
                      <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
                        Live
                      </span>
                    )}
                    <ExternalLink size={14} className="text-white/20 group-hover:text-indigo-400 transition-colors flex-shrink-0 mt-1" />
                  </div>
                  </div>

                  <p className="text-sm text-white/50 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {Object.entries(project.metrics).map(([k, v]) => (
                      <span key={k} className="text-xs px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/10">
                        {v}
                      </span>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/30">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {/* GitHub Stats Banner */}
          <div className="mt-10 glass rounded-2xl p-6 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-1">
                🐙 View all 15 repositories on GitHub
              </h3>
              <p className="text-xs text-white/40">
                Python · Jupyter Notebook · Machine Learning · Deep Learning
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              {/* Live GitHub stats images */}
              <img
                src="https://github-readme-stats.vercel.app/api/top-langs?username=dpavansekhar&show_icons=true&locale=en&layout=compact&theme=transparent&text_color=a0a0b0&title_color=818cf8&border_color=ffffff10"
                alt="Top Languages"
                className="rounded-lg h-20 object-cover"
                loading="lazy"
              />
              <a
                href="https://github.com/dpavansekhar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/8 border border-white/10 text-white/70 hover:text-white text-sm transition-all whitespace-nowrap"
              >
                <Github size={15} />
                GitHub Profile
              </a>
            </div>
          </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="glass-strong rounded-2xl max-w-xl w-full max-h-[80vh] overflow-y-auto border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Hero */}
              <div className={`w-full h-32 bg-gradient-to-br ${selected.gradient} rounded-t-2xl flex items-center justify-center`}>
                <span className="text-6xl">{selected.icon}</span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{selected.title}</h3>
                    <p className="text-sm text-white/40">{selected.subtitle}</p>
                  </div>
                  <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-white/5 text-white/40">
                    <X size={18} />
                  </button>
                </div>

                <p className="text-sm text-white/60 leading-relaxed mb-5">{selected.description}</p>

                {/* Features */}
                <h4 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-2">Features</h4>
                <ul className="space-y-1.5 mb-5">
                  {selected.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                      <span className="text-indigo-400 mt-0.5">▸</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <h4 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-2">Tech Stack</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selected.tech.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-white/60">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3 flex-wrap">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white/70 hover:text-white text-sm transition-all"
                  >
                    <Github size={14} />
                    View Code
                  </a>
                  {"demo" in selected && selected.demo && (
                    <a
                      href={selected.demo as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/80 hover:bg-indigo-500 text-white text-sm transition-all"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
            </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}