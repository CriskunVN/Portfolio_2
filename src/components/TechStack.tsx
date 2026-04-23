import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages & Runtime",
    skills: ["JavaScript", "TypeScript", "NodeJS", "Java"],
    icon: "⚡",
  },
  {
    title: "Frameworks & Libraries",
    skills: ["NestJS", "ExpressJS", "SpringBoot", "React", "Next.js"],
    icon: "🔧",
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB"],
    icon: "🗄️",
  },
  {
    title: "Tools & DevOps",
    skills: ["Git/GitHub", "Docker", "Postman", "Swagger", "Render/Railway"],
    icon: "🚀",
  },
  {
    title: "Architecture & Patterns",
    skills: ["RESTful API", "Socket.io", "JWT Auth", "TypeORM", "OOP"],
    icon: "🏗️",
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="bg-bg/70 py-16 md:py-24">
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
              Tech Stack
            </span>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-text-primary font-light mb-3">
              Technical <span className="font-display italic">skills</span>
            </h2>
            <p className="text-sm md:text-base text-muted max-w-md">
              Technologies and tools I use to bring ideas to life.
            </p>
          </div>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-50px" }}
              className="group p-6 rounded-2xl border border-stroke bg-surface/30 hover:bg-surface transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{category.icon}</span>
                <h3 className="text-sm font-medium text-text-primary uppercase tracking-wider">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-full border border-stroke text-muted hover:text-text-primary hover:border-muted transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-8 p-6 rounded-2xl border border-stroke bg-surface/30"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xl">🎓</span>
            <h3 className="text-sm font-medium text-text-primary uppercase tracking-wider">
              Education
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-text-primary font-medium">
                Duy Tan University
              </p>
              <p className="text-sm text-muted">
                Bachelor of Science in Software Engineering
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted shrink-0">
              <span className="px-3 py-1 rounded-full border border-stroke">
                GPA: 3.2/4.0
              </span>
              <span className="px-3 py-1 rounded-full border border-stroke">
                Final Year
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
