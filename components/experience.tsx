"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Brain, Code2 } from "lucide-react"

const experiences = [
  {
    company: "SmartBridge Indonesia",
    role: "Artificial Intelligence & Machine Learning Intern",
    icon: Brain,
    description: [
      "Machine learning projects",
      "AI workflows",
      "Model development",
      "Data preprocessing",
    ],
    gradient: "from-blue-500 to-indigo-500",
    bg: "from-blue-50 to-indigo-50",
  },
  {
    company: "SandSpace Technologies",
    role: "Java Full Stack Intern",
    icon: Code2,
    description: [
      "Full-stack development",
      "Library management platform",
      "Spring Boot backend",
      "UI optimization",
      "Database integration",
    ],
    gradient: "from-cyan-500 to-teal-500",
    bg: "from-cyan-50 to-teal-50",
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-4">Experience</h2>
            <h3 className="text-4xl sm:text-5xl font-bold text-foreground">
              Professional <span className="gradient-text">Journey</span>
            </h3>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent hidden md:block" />

            {/* Experience Cards */}
            <div className="space-y-8">
              {experiences.map((exp) => (
                <motion.div
                  key={exp.company}
                  variants={itemVariants}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-accent hidden md:flex items-center justify-center shadow-lg shadow-primary/30">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>

                  {/* Card */}
                  <div className="md:ml-20 group">
                    <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 relative overflow-hidden">
                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${exp.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                      <div className="relative">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${exp.gradient} p-[1px] shrink-0 shadow-lg`}>
                            <div className="w-full h-full rounded-xl bg-white flex items-center justify-center">
                              <exp.icon className="w-6 h-6 text-foreground" />
                            </div>
                          </div>
                          <div>
                            <h4 className="text-xl font-bold text-foreground">{exp.company}</h4>
                            <p className="text-primary font-medium">{exp.role}</p>
                          </div>
                        </div>

                        {/* Description */}
                        <ul className="space-y-3">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-muted-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
