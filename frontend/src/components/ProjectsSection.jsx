import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Zap, FileText, Folder, Shield, Video, Sparkles, Code2, ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "AI & SaaS", "Real-Time", "Full Stack", "Collaboration"];

const projects = [
  {
    id: "smart-resume",
    title: "Smart Resume – AI-Powered Resume Builder",
    subtitle: "AI-Driven Resume Scoring & Enhancement",
    description:
      "An intelligent AI-powered resume enhancement platform with smart suggestions, real-time score analysis, ATS optimization, and a responsive interface. Built with Next.js and deployed on Vercel.",
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript", "MongoDB"],
    icon: FileText,
    github: "https://github.com/NandkumarBirgad/smart-resume",
    demo: "https://smart-resume-eh3u.vercel.app",
    accentColor: "hsl(262 83% 68%)",
    category: "AI & SaaS",
    featured: true,
    label: "AI / SaaS",
  },
  {
    id: "media-sync",
    title: "Media Sync App",
    subtitle: "Real-Time Watch Party & Media Sync",
    description:
      "A real-time media synchronization platform where users can watch videos and listen to audio together in synced rooms. One host controls playback while all participants stay in 100% sync.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Docker"],
    icon: Video,
    github: "https://github.com/NandkumarBirgad/Media-Sync-App.git",
    demo: "https://media-sync-app-nsau.vercel.app",
    accentColor: "hsl(186 85% 55%)",
    category: "Real-Time",
    label: "Real-Time",
  },
  {
    id: "raisina-erp",
    title: "Raisina Study Centre ERP",
    subtitle: "Enterprise Operations Management System",
    description:
      "A comprehensive ERP system for managing study centre operations including student records, attendance tracking, fee management dashboards, and role-based access control.",
    tech: ["React", "Node.js", "MongoDB", "JWT", "Tailwind CSS", "REST API"],
    icon: Folder,
    github: "https://github.com/NandkumarBirgad/Raisina_Study_Centre_ERP.git",
    demo: "https://raisina-study-centre-erp.vercel.app",
    accentColor: "hsl(330 85% 65%)",
    category: "Full Stack",
    label: "Full Stack",
  },
  {
    id: "notes-sharing",
    title: "Notes Sharing Platform",
    subtitle: "Collaborative Study Notes Hub",
    description:
      "A collaborative platform for sharing and organizing digital study notes with instant updates, subject categorization, user authentication, and an intuitive modern UI.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io", "Tailwind CSS"],
    icon: Zap,
    github: "https://github.com/NandkumarBirgad/Notes-sharing.git",
    demo: "https://notes-sharing-two.vercel.app/",
    accentColor: "hsl(45 95% 60%)",
    category: "Collaboration",
    label: "Collaboration",
  },
  {
    id: "deepfake-ai",
    title: "DeepFake Detection System",
    subtitle: "AI Content Authenticity Verifier",
    description:
      "A deep learning-based system for detecting deepfake videos, manipulated images, and AI-generated content, providing high confidence scores with a user-friendly web interface.",
    tech: ["Python", "TensorFlow", "Flask", "React", "Deep Learning"],
    icon: Shield,
    github: "https://github.com/NandkumarBirgad/deepguard-ai.git",
    demo: "https://deepguard-ai-3.onrender.com",
    accentColor: "hsl(0 85% 65%)",
    category: "AI & SaaS",
    label: "AI / ML",
  },
];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "150px 0px 150px 0px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 md:py-36 relative" ref={ref}>
      {/* Background Decorative Grids */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <motion.div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(186 85% 55% / 0.08), transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(262 83% 68% / 0.08), transparent 70%)" }}
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3 text-primary">
            — Portfolio Showcase —
          </p>
          <h2 className="section-title text-4xl md:text-6xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full mt-4" style={{ background: "linear-gradient(90deg, hsl(262 83% 68%), hsl(186 85% 55%))" }} />
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Explore my latest full-stack web applications, AI tools, and real-time interactive systems.
          </p>
        </motion.div>

        {/* Category Filter Tabs with Motion Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-14"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "text-white shadow-lg"
                  : "text-muted-foreground hover:text-foreground glass-card hover:border-primary/40"
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-accent -z-10 shadow-md"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Projects Grid with 3D Perspective */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:1200px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  rotateX: 3,
                  rotateY: -2,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card-hover group relative flex flex-col rounded-2xl overflow-hidden border border-border/60 hover:border-primary/50 transition-all duration-400 transform-gpu [transform-style:preserve-3d]"
              >
                {/* Banner / Accent Header */}
                <div
                  className="h-48 relative overflow-hidden flex items-center justify-center p-6 transition-colors duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${project.accentColor}20, ${project.accentColor}08)`,
                  }}
                >
                  <div className="absolute inset-0 bg-grid opacity-30" />

                  {/* Icon Card */}
                  <motion.div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentColor}35, ${project.accentColor}12)`,
                      border: `1px solid ${project.accentColor}50`,
                      boxShadow: `0 10px 30px ${project.accentColor}25`,
                    }}
                  >
                    <project.icon size={28} style={{ color: project.accentColor }} />
                  </motion.div>

                  {/* Top Left Feature Badge */}
                  {project.featured && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-primary/90 text-white shadow-md backdrop-blur-md">
                        <Sparkles size={12} className="animate-spin-slow" /> Featured
                      </span>
                    </div>
                  )}

                  {/* Top Right Label Chip */}
                  <div className="absolute top-3 right-3 z-10">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md shadow-sm"
                      style={{
                        background: `${project.accentColor}25`,
                        color: project.accentColor,
                        border: `1px solid ${project.accentColor}40`,
                      }}
                    >
                      {project.label}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-6 md:p-7">
                  <h3 className="text-xl font-bold font-heading mb-2 text-foreground group-hover:text-primary transition-colors duration-200 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm text-foreground/85 leading-relaxed mb-5 flex-1 font-normal">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-lg font-medium transition-transform group-hover:scale-105"
                        style={{
                          background: `${project.accentColor}14`,
                          border: `1px solid ${project.accentColor}30`,
                          color: project.accentColor,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2 mt-auto border-t border-border/40">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold border border-border/70 text-foreground hover:bg-primary/10 hover:border-primary/50 transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Code2 size={16} />
                      Code
                    </motion.a>

                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-extrabold text-black dark:text-white shadow-md transition-all duration-200"
                      style={{
                        background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor}dd)`,
                        boxShadow: `0 4px 18px ${project.accentColor}40`,
                      }}
                      whileHover={{ scale: 1.03, boxShadow: `0 6px 24px ${project.accentColor}60` }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <span className="text-black dark:text-white font-extrabold">Live Demo</span>
                      <ArrowUpRight size={16} className="text-black dark:text-white stroke-[2.5]" />
                    </motion.a>
                  </div>
                </div>

                {/* Subtle Hover Accent Outline */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                  style={{ boxShadow: `inset 0 0 0 1.5px ${project.accentColor}40` }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Call to Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 md:p-10 max-w-3xl mx-auto rounded-3xl relative overflow-hidden glow-border">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h4 className="text-xl md:text-2xl font-bold font-heading mb-1 text-foreground">
                  Explore More Repositories
                </h4>
                <p className="text-sm text-muted-foreground">
                  Check out all my open-source projects, experiments, and code on GitHub.
                </p>
              </div>

              <motion.a
                href="https://github.com/NandkumarBirgad"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-7 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 shrink-0 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={18} />
                <span>Visit GitHub Profile</span>
                <ArrowUpRight size={16} />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
