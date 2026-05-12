"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Award, BadgeCheck } from "lucide-react"

const certifications = [
  {
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
  },
  {
    name: "Java Full Stack",
    issuer: "SandSpace",
  },
  {
    name: "AI | ML | NLP",
    issuer: "ExcelR",
  },
  {
    name: "BTP Full Stack",
    issuer: "Udemy",
  },
  {
    name: "Python Certification",
    issuer: "Certified",
  },
  {
    name: "Basics for Data Science",
    issuer: "Certified",
  },
]

const achievements = [
  "Outstanding Presentation Award at College Tech Expo",
  "Coordinated technical fest and project expo",
  "Published AI research project",
]

export function Certifications() {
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
    <section className="relative py-32 overflow-hidden bg-secondary/30">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Certifications */}
            <div>
              <motion.div variants={itemVariants} className="mb-10">
                <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-4">Certifications</h2>
                <h3 className="text-3xl sm:text-4xl font-bold text-foreground">
                  Professional <span className="gradient-text">Credentials</span>
                </h3>
              </motion.div>

              <div className="grid sm:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <motion.div
                    key={cert.name}
                    variants={itemVariants}
                    className="group"
                  >
                    <div className="bg-white rounded-xl p-5 h-full border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center shrink-0">
                          <BadgeCheck className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground text-sm leading-tight mb-1">{cert.name}</h4>
                          <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <motion.div variants={itemVariants} className="mb-10">
                <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-4">Achievements</h2>
                <h3 className="text-3xl sm:text-4xl font-bold text-foreground">
                  Notable <span className="gradient-text">Accomplishments</span>
                </h3>
              </motion.div>

              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="group"
                  >
                    <div className="bg-white rounded-xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-amber-200 transition-all duration-300">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center shrink-0">
                          <Award className="w-6 h-6 text-amber-600" />
                        </div>
                        <p className="text-foreground font-medium">{achievement}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
