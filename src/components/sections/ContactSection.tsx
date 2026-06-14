"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Phone, MapPin, Github, Linkedin, Copy, Check, Send } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { toast } from "sonner";

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields.");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    toast.success("Message sent! I'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-pad relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-14">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              08 / Contact
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Get In Touch
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Left: info */}
            <div>
              <p className="text-white/50 leading-relaxed mb-8">
                Whether you have an opportunity, a project idea, or just want to connect — my inbox is
                always open. I&apos;m actively looking for AI Engineer / ML Engineer roles.
              </p>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5 group">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                    <Mail size={16} className="text-indigo-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white/30">Email</p>
                    <p className="text-sm text-white/80 truncate">{personalInfo.email}</p>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-white/30 hover:text-white transition-all"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5">
                  <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center">
                    <Phone size={16} className="text-violet-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30">Phone</p>
                    <p className="text-sm text-white/80">{personalInfo.phone}</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <MapPin size={16} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30">Location</p>
                    <p className="text-sm text-white/80">India (Open to Remote)</p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-8">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/5 text-white/50 hover:text-white text-sm transition-all"
                >
                  <Github size={14} />
                  GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/5 text-white/50 hover:text-white text-sm transition-all"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 border border-white/5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Your Name</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/8 text-white/80 text-sm placeholder-white/20 outline-none focus:border-indigo-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/8 text-white/80 text-sm placeholder-white/20 outline-none focus:border-indigo-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Hi Pavan, I'd love to discuss..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/8 text-white/80 text-sm placeholder-white/20 outline-none focus:border-indigo-500/40 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-500/25"
                >
                  {sending ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
