import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, CheckCircle2, ArrowUpRight, Award, ShieldCheck, Briefcase } from "lucide-react";

const certifications = [
  {
    id: "fullstack-cert",
    title: "Full Stack Development & Programming",
    issuer: "Coding Seekho",
    date: "2025",
    credentialUrl: "https://drive.google.com/file/d/1A3JL69H6XcdPJmmi6xOGwBHaR034rInG/view?usp=drive_link",
    description: "Trained in core programming and full stack web development using MERN Stack with extensive hands-on project experience.",
    emoji: "🏅",
    icon: Award,
    color: "hsl(262 83% 68%)",
    type: "Certificate",
  },
  {
    id: "hummingbyte-intern",
    title: "Software Developer Intern",
    issuer: "Humming Byte Technologies Pvt. Ltd.",
    date: "Dec 2024 – May 2025",
    credentialUrl: "https://drive.google.com/file/d/13zyY0FIvlM-IeELx3FSFvWBNj4Vy_lOC/view?usp=drive_link",
    description: "6 months of practical experience in software development, professional engineering practices, REST API design, and team collaboration.",
    emoji: "💼",
    icon: Briefcase,
    color: "hsl(186 85% 55%)",
    type: "Internship",
  },
  {
    id: "kaggle-python",
    title: "Python Coder",
    issuer: "Kaggle",
    date: "November 2025",
    credentialUrl: "https://drive.google.com/file/d/1nsr2h0BSMxUjb1XpPkgj-rfDD8-M0M_I/view?usp=sharing",
    description: "Recognized as an active Kaggle Community Member for participation with data science datasets, Python notebooks, and machine learning models.",
    emoji: "🐍",
    icon: ShieldCheck,
    color: "hsl(45 95% 60%)",
    type: "Certificate",
  },
];

export const CertificationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "150px 0px 150px 0px" });

  return (
    <section id="certifications" className="py-24 md:py-36 relative" ref={ref}>
      {/* Background Decorative Gradient */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, transparent, hsl(var(--secondary) / 0.4), transparent)" }} />
      <motion.div
        className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(186 85% 55% / 0.08), transparent 70%)" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3 text-primary">
            — Achievements & Experience —
          </p>
          <h2 className="section-title text-4xl md:text-6xl">
            <span className="gradient-text">Certifications</span> & Internship
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full mt-4" style={{ background: "linear-gradient(90deg, hsl(262 83% 68%), hsl(186 85% 55%))" }} />
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-base md:text-lg">
            Verified credentials and real-world software engineering experience.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="glass-card-hover group relative flex flex-col rounded-2xl overflow-hidden border border-border/60 hover:border-primary/50 transition-all duration-400"
            >
              {/* Top accent gradient line */}
              <div
                className="h-1.5 w-full"
                style={{ background: `linear-gradient(90deg, ${cert.color}, ${cert.color}66)` }}
              />

              {/* Card Body */}
              <div className="flex flex-col flex-1 p-6 md:p-7">
                {/* Header Row */}
                <div className="flex items-start justify-between mb-5">
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      background: `${cert.color}20`,
                      border: `1px solid ${cert.color}40`,
                      boxShadow: `0 8px 24px ${cert.color}20`,
                    }}
                  >
                    {cert.emoji}
                  </motion.div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className="text-xs px-3 py-1 rounded-full font-bold shadow-sm"
                      style={{
                        background: `${cert.color}22`,
                        color: cert.color,
                        border: `1px solid ${cert.color}40`,
                      }}
                    >
                      {cert.type}
                    </span>
                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
                      <Calendar size={13} className="text-primary" />
                      <span>{cert.date}</span>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-heading mb-2 text-foreground group-hover:text-primary transition-colors duration-200 leading-snug">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 size={16} style={{ color: cert.color }} />
                  <p className="text-sm font-bold text-foreground/90">
                    {cert.issuer}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-foreground/85 leading-relaxed flex-1 mb-6 font-normal">
                  {cert.description}
                </p>

                {/* High-Contrast Theme-Aware CTA Button */}
                <motion.a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-extrabold text-black dark:text-white shadow-md transition-all duration-200"
                  style={{
                    background: `linear-gradient(135deg, ${cert.color}, ${cert.color}dd)`,
                    boxShadow: `0 4px 18px ${cert.color}40`,
                  }}
                  whileHover={{ scale: 1.03, boxShadow: `0 6px 24px ${cert.color}60` }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="text-black dark:text-white font-extrabold">View Credential</span>
                  <ArrowUpRight size={16} className="text-black dark:text-white stroke-[2.5]" />
                </motion.a>
              </div>

              {/* Hover Accent Glow Outline */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                style={{ boxShadow: `inset 0 0 0 1.5px ${cert.color}40` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
