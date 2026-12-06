'use client';

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";

const FEATURED = {
  id: "rizmimind",
  title: "RizmiMind",
  domain: "Education",
  summary:
    "Socratic AI tutor built for Ontario students from Grade 9 to 12. Guides learners to answers through questions rather than giving them away — with a parent dashboard for progress tracking.",
  metric: "Ontario G9-12 curriculum",
  stack: ["Claude AI", "Next.js", "Supabase", "Stripe"],
  image: null,
  href: "https://rizmimind.ca",
  featured: true,
};

const PROJECTS = [
  {
    id: "facelens",
    title: "FaceLens",
    domain: "Healthcare",
    summary:
      "AI-powered facial analysis app that delivers real-time skin insights and personalised recommendations — live at facelens.app.",
    metric: "Live product",
    stack: ["Computer vision", "Claude AI", "Real-time inference"],
    image: null,
    gradient: "linear-gradient(135deg, #0F172A 0%, #1E3A5F 45%, #0C4A6E 100%)",
    href: "https://facelens.app",
    live: true,
  },
  {
    id: "medvision",
    title: "MedVision diagnostic support",
    domain: "Healthcare",
    summary:
      "Retinal and radiology imaging analysis that flags findings for clinician review, cutting time-to-read.",
    metric: "60% faster reads",
    stack: ["Medical imaging", "Deep learning", "Clinical workflow"],
    image: "/im1.png",
  },
  {
    id: "financebot",
    title: "Document risk classification",
    domain: "Finance",
    summary:
      "Automated financial document parsing that classifies risk and routes exceptions to analysts.",
    metric: "95% classification accuracy",
    stack: ["NLP", "Document AI", "Automation"],
    image: "/Document risk classification.png",
  },
  {
    id: "security-monitor",
    title: "Real-time threat detection",
    domain: "Security",
    summary:
      "Anomaly detection across network traffic, tuned to cut false positives without missing real threats.",
    metric: "85% fewer false positives",
    stack: ["Anomaly detection", "Streaming inference", "MLOps"],
    image: "/Real-time threat detection.png",
  },
  {
    id: "wind-turbine",
    title: "Wind turbine inspection",
    domain: "Industrial",
    summary:
      "Drone-mounted vision system that inspects turbine blades for damage without grounding the turbine.",
    metric: "99.9% uptime",
    stack: ["Computer vision", "Edge deployment", "Kubernetes"],
    image: "/Wind turbine inspection.png",
  },
  {
    id: "logistics",
    title: "Route and load optimization",
    domain: "Industrial",
    summary:
      "Supply-chain optimization engine balancing delivery cost against service-level targets.",
    metric: "25% cost reduction",
    stack: ["Optimization", "Logistics", "Cloud infrastructure"],
    image: "/Route and load optimization.png",
  },
];

const FILTERS = ["All", "Education", "Healthcare", "Industrial", "Finance", "Security"];

export default function ProjectShowcase() {
  const [filter, setFilter] = useState("All");
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const showFeatured = filter === "All" || filter === "Education";

  const filtered = useMemo(
    () => filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.domain === filter),
    [filter]
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#F8FAFC] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.22em] text-[#059669]/90">
              [ SELECTED WORK ]
            </p>
            <h2 className="font-display text-[2rem] font-medium tracking-tight text-[#111827] sm:text-[2.6rem]">
              Systems we&rsquo;ve shipped.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-wide transition-colors ${
                  filter === f
                    ? "border-[#059669] text-[#059669]"
                    : "border-[#D1D5DB] text-[#6B7280] hover:border-[#9CA3AF] hover:text-[#111827]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {showFeatured && (
              <FeaturedCard key="rizmimind" project={FEATURED} inView={inView} />
            )}
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={showFeatured ? i + 1 : i} inView={inView} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedCard({ project, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative aspect-[4/3] col-span-1 cursor-pointer overflow-hidden rounded-2xl"
    >
      {/* Gradient background */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.06 : 1, filter: hovered ? "brightness(0.65)" : "brightness(1)" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ background: "linear-gradient(135deg, #4F1D91 0%, #3730A3 50%, #1E1B4B 100%)" }}
      />

      {/* Subtle noise texture overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(circle at 70% 20%, rgba(139,92,246,0.4) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(79,29,145,0.5) 0%, transparent 50%)" }}
      />

      {/* Dark gradient overlay at bottom */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-[#111827]/10 to-transparent" />

      {/* Logo top-left */}
      <div className="absolute left-5 top-5 z-10">
        <Image src="/rizmimind-logo.png" alt="RizmiMind" width={150} height={40} className="object-contain rounded-lg" />
      </div>

      {/* LIVE PRODUCT badge top-right */}
      <div className="absolute right-5 top-5 z-10">
        <span className="rounded-full border border-[#059669]/60 bg-[#111827]/40 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#059669] backdrop-blur-sm">
          LIVE PRODUCT
        </span>
      </div>

      {/* Hover corner frame */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-3 border border-[#059669]/60"
          >
            <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[#059669]" />
            <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-[#059669]" />
            <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[#059669]" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[#059669]" />
            <span className="absolute -top-6 left-0 font-mono text-[10px] tracking-[0.16em] text-[#059669]">
              {project.domain.toUpperCase()} &middot; {project.metric}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-5">
        <motion.p animate={{ y: hovered ? -2 : 0 }} className="font-display text-[1.1rem] font-medium tracking-tight text-white">
          {project.title}
        </motion.p>

        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <p className="mt-2 font-sans text-[13px] leading-relaxed text-white/80">
                {project.summary}
              </p>
              <div className="mt-3">
                <span className="font-mono text-[11px] tracking-wide text-[#059669]">
                  rizmimind.ca &rarr;
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.a>
  );
}

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  const inner = (
    <>
      {project.gradient ? (
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.06 : 1, filter: hovered ? "brightness(0.65)" : "brightness(1)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ background: project.gradient }}
        />
      ) : (
        <motion.img
          src={project.image}
          alt={project.title}
          animate={{ scale: hovered ? 1.06 : 1, filter: hovered ? "brightness(0.65)" : "brightness(0.95)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => { e.target.style.display = "none"; }}
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-[#111827]/10 to-transparent" />

      {project.live && (
        <div className="absolute right-4 top-4 z-10">
          <span className="rounded-full border border-[#059669]/60 bg-[#111827]/40 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#059669] backdrop-blur-sm">
            LIVE PRODUCT
          </span>
        </div>
      )}

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-3 border border-[#059669]/60"
          >
            <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[#059669]" />
            <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-[#059669]" />
            <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[#059669]" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[#059669]" />
            <span className="absolute -top-6 left-0 font-mono text-[10px] tracking-[0.16em] text-[#059669]">
              {project.domain.toUpperCase()} &middot; {project.metric}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <motion.p animate={{ y: hovered ? -2 : 0 }} className="font-display text-[1.1rem] font-medium tracking-tight text-white">
          {project.title}
        </motion.p>

        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <p className="mt-2 font-sans text-[13px] leading-relaxed text-white/80">
                {project.summary}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span key={s} className="rounded-full border border-white/20 px-2.5 py-1 font-mono text-[10px] text-white/70">
                      {s}
                    </span>
                  ))}
                </div>
                {project.href && (
                  <span className="font-mono text-[11px] tracking-wide text-[#059669]">
                    facelens.app &rarr;
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );

  const sharedClass = "group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#0F172A]";

  return project.href ? (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: inView ? index * 0.06 : 0, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={sharedClass}
    >
      {inner}
    </motion.a>
  ) : (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: inView ? index * 0.06 : 0, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={sharedClass}
    >
      {inner}
    </motion.div>
  );
}
