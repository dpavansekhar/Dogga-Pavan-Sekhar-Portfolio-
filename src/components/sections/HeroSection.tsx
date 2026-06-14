"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download, ArrowRight, Mail, Github, Linkedin, ChevronDown } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const codeSnippets = [
  "model = NeuralNetwork(layers=[512, 256, 128])",
  "accuracy = model.train(X_train, y_train)",
  "predictions = model.predict(X_test)",
  "embeddings = bert.encode(sentences)",
  "loss = criterion(outputs, labels)",
  "optimizer.zero_grad(); loss.backward()",
];

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      });
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const typeSequence = personalInfo.typingRoles.flatMap((role) => [role, 2000]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 mesh-bg" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-indigo-500/5 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-violet-500/5 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating code snippets */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {codeSnippets.map((snippet, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-xs text-indigo-400/15 whitespace-nowrap"
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: [0, 0.4, 0], x: "200%" }}
            transition={{
              duration: 12 + i * 2,
              delay: i * 3,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ top: `${15 + i * 12}%` }}
          >
            {snippet}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center pt-20">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-indigo-500/20 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-white/60 font-mono">
                Available for opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2 leading-tight">
              <span className="text-white">Hi, I&apos;m </span>
              <span className="gradient-text">Pavan</span>
            </h1>
            <p className="text-white/40 text-lg font-light mb-4">
              Dogga Pavan Sekhar
            </p>

            {/* Typing animation */}
            <div className="text-xl md:text-2xl font-semibold text-white/80 mb-6 h-8">
              <TypeAnimation
                sequence={typeSequence}
                wrapper="span"
                speed={50}
                deletionSpeed={70}
                repeat={Infinity}
                className="gradient-text"
              />
            </div>

            {/* Summary */}
            <p className="text-white/50 text-base leading-relaxed mb-8 max-w-lg">
              {personalInfo.summary}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                download
                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
              >
                <Download size={15} />
                Download Resume
              </a>
              <button
                onClick={() =>
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }
                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl glass hover:bg-white/5 text-white/80 hover:text-white font-medium text-sm transition-all"
              >
                View Projects
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass hover:bg-white/5 text-white/60 hover:text-white font-medium text-sm transition-all"
              >
                <Mail size={15} />
                Contact Me
              </button>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 mt-8">
              <span className="text-xs text-white/30">Find me on</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Avatar with glow ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Outer glow rings */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-500/30 blur-2xl scale-110 animate-pulse-glow" />
            <div className="absolute -inset-4 rounded-full border border-indigo-500/10 animate-spin-slow" />
            <div className="absolute -inset-8 rounded-full border border-violet-500/5 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "16s" }} />

            {/* Avatar */}
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-indigo-500/30 glow">
              {/* Gradient avatar placeholder */}
              <div className="w-full h-full bg-gradient-to-br from-indigo-900/80 via-violet-900/80 to-slate-900 flex flex-col items-center justify-center">
                <span className="text-5xl md:text-6xl font-bold gradient-text">DPS</span>
                <span className="text-xs text-white/30 mt-2 font-mono">AI Engineer</span>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 px-3 py-1.5 rounded-xl glass border border-emerald-500/20 text-xs text-emerald-400 font-mono"
            >
              CGPA 9.13
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-xl glass border border-indigo-500/20 text-xs text-indigo-400 font-mono"
            >
              5+ Internships
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20"
      >
        <span className="text-xs">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
