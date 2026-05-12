"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, Layout, Server, Database, Brain, Layers, Wrench } from "lucide-react"

const skillCategories = [
  {
    name: "Programming",
    icon: Code2,
    skills: ["Java", "Python", "JavaScript"],
    gradient: "from-blue-500 to-cyan-500",
    bg: "from-blue-50 to-cyan-50",
  },
  {
    name: "Frontend",
    icon: Layout,
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
    gradient: "from-pink-500 to-rose-500",
    bg: "from-pink-50 to-rose-50",
  },
  {
    name: "Backend",
    icon: Server,
    skills: ["Spring Boot", "REST APIs", "FastAPI", "Flask"],
    gradient: "from-green-500 to-emerald-500",
    bg: "from-green-50 to-emerald-50",
  },
  {
    name: "Database",
    icon: Database,
    skills: ["MySQL"],
    gradient: "from-orange-500 to-amber-500",
    bg: "from-orange-50 to-amber-50",
  },
  {
    name: "AI & ML",
    icon: Brain,
    skills: ["Machine Learning", "NLP", "Data Analysis", "Model Training"],
    gradient: "from-blue-600 to-indigo-500",
    bg: "from-blue-50 to-indigo-50",
  },
  {
    name: "SAP",
    icon: Layers,
    skills: ["SAP BTP", "SAP Fiori", "SAP Fundamentals"],
    gradient: "from-cyan-500 to-teal-500",
    bg: "from-cyan-50 to-teal-50",
  },
  {
    name: "Tools",
    icon: Wrench,
    skills: ["GitHub", "VS Code", "Postman", "Render"],
    gradient: "from-slate-500 to-zinc-500",
    bg: "from-slate-50 to-zinc-50",
  },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section id="skills" className="relative py-32 overflow-hidden bg-secondary/30">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-4">Skills</h2>
            <h3 className="text-4xl sm:text-5xl font-bold text-foreground">
              My <span className="gradient-text">Technical</span> Arsenal
            </h3>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skillCategories.map((category) => (
              <motion.div
                key={category.name}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 h-full border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 relative overflow-hidden">
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Icon */}
                  <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} p-[1px] mb-5`}>
                    <div className="w-full h-full rounded-xl bg-white flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-foreground" />
                    </div>
                  </div>

                  {/* Category Name */}
                  <h4 className="relative text-lg font-semibold text-foreground mb-4">{category.name}</h4>

                  {/* Skills */}
                  <div className="relative flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        className="px-3 py-1.5 text-sm rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
                        whileHover={{ scale: 1.05 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
