"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Brain, Database, Server, Wrench } from "lucide-react";
import { skills } from "@/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 size={18} />,
  Brain: <Brain size={18} />,
  Database: <Database size={18} />,
  Server: <Server size={18} />,
  Wrench: <Wrench size={18} />,
};

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-white/70">{name}</span>
        <span className="text-xs font-mono text-white/30">{level}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="section-pad relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Header */}
          <div className="mb-14">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              02 / Skills
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Technical Expertise
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((category, i) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 border border-white/5 card-hover"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${category.color}20`, color: category.color }}
                  >
                    {iconMap[category.icon]}
                  </div>
                  <h3 className="text-sm font-semibold text-white">{category.category}</h3>
                </div>

                {/* Skill bars */}
                <div>
                  {category.items.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={category.color}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
