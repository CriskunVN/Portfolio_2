import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "GoPark",
    subtitle: "Parking Lot Booking",
    description:
      "Smart booking application for searching, reserving, and managing parking spaces in real-time with NestJS backend and Next.js frontend.",
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Next.js"],
    period: "Mar 2026 — Present",
    role: "Backend Focus",
    image:
      "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=800&q=80",
    span: "md:col-span-7",
    aspect: "aspect-[7/5]",
    github: "https://github.com/CriskunVN/GoPark_BE_2026",
  },
  {
    title: "GoLogi",
    subtitle: "Warehouse Management",
    description:
      "Comprehensive warehouse management system to synchronize inventory and streamline multi-channel order processing.",
    tags: ["NestJS", "TypeORM", "PostgreSQL", "React"],
    period: "Dec 2025 — Mar 2026",
    role: "Fullstack",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
    span: "md:col-span-5",
    aspect: "aspect-[5/5]",
    github: "https://github.com/CriskunVN/GoLogi_BE",
  },
  {
    title: "GoMess",
    subtitle: "Real-time Messaging",
    description:
      "Real-time messaging platform enabling seamless communication with instant message delivery, WebSockets, and status updates.",
    tags: ["ExpressJS", "Socket.io", "MongoDB", "React"],
    period: "Sep 2025 — Dec 2025",
    role: "Fullstack",
    image:
      "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80",
    span: "md:col-span-7",
    aspect: "aspect-[7/5]",
    github: "https://github.com/CriskunVN/GoMess_BE",
  },
  {
    title: "API Backend E-commerce Shop",
    subtitle: "E-commerce",
    description:
      "E-commerce platform enabling seamless communication with instant message delivery, WebSockets, and status updates.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    period: "Sep 2023 — Dec 2023",
    role: "Backend",
    image:
      "https://imgs.search.brave.com/T4RdO8mO1RU9UI2exp4X91JQgl7uLXsF3tbv5U1yzf4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wbHVz/LnVuc3BsYXNoLmNv/bS9wcmVtaXVtX3Bo/b3RvLTE2ODQ3ODU2/MTg3MjctMzc4YTNh/NWU5MWM1P2ZtPWpw/ZyZxPTYwJnc9MzAw/MCZpeGxpYj1yYi00/LjEuMCZpeGlkPU0z/d3hNakEzZkRCOE1I/eHpaV0Z5WTJoOE5Y/eDhaV052YlcxbGNt/TmxmR1Z1ZkRCOGZE/QjhmSHd3",
    span: "md:col-span-5",
    aspect: "aspect-[5/5]",
    github: "https://github.com/CriskunVN/Shopapp_java_be",
  },
];

export default function SelectedWorks() {
  return (
    <section id="selected-works" className="bg-bg/70 py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Selected Work
            </span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-text-primary font-light mb-3">
                Featured <span className="font-display italic">projects</span>
              </h2>
              <p className="text-sm md:text-base text-muted max-w-md">
                Real-world projects I've built, from concept to deployment.
              </p>
            </div>
            <a
              href="https://github.com/CrisKunVN"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 group relative rounded-full text-sm px-6 py-3 text-text-primary transition-all duration-300 hover:scale-105 border border-stroke hover:border-transparent"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute inset-[2px] rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                View GitHub
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      viewport={{ once: true, margin: "-50px" }}
      className={`${project.span} group cursor-pointer`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`relative ${project.aspect} rounded-3xl overflow-hidden border border-stroke bg-surface`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Halftone overlay */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #000 1px, transparent 1px)",
            backgroundSize: "4px 4px",
          }}
        />

        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-bg/80 backdrop-blur-lg transition-opacity duration-500 flex flex-col items-center justify-center p-6 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="text-center max-w-sm">
            <span className="text-xs text-muted uppercase tracking-[0.2em] mb-2 inline-block">
              {project.role} · {project.period}
            </span>
            <h3 className="text-2xl font-display italic text-text-primary mb-1">
              {project.title}
            </h3>
            <p className="text-sm text-muted mb-4 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-stroke text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="relative inline-block">
              <span
                className="absolute rounded-full accent-gradient animate-gradient-shift"
                style={{ inset: "-2px" }}
              />
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block rounded-full bg-bg px-5 py-2 text-sm text-text-primary font-medium"
              >
                View on GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
