"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { BookOpen, Award, ExternalLink } from "lucide-react"

export function Publication() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-32 overflow-hidden bg-secondary/30">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-4">Publication</h2>
            <h3 className="text-4xl sm:text-5xl font-bold text-foreground">
              Research <span className="gradient-text">Work</span>
            </h3>
          </div>

          {/* Publication Card */}
          <motion.div
            className="relative group"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            {/* Soft Shadow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

            <div className="relative bg-white rounded-3xl p-8 lg:p-12 border border-border shadow-sm group-hover:shadow-xl transition-all duration-500 overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-accent/5 to-transparent rounded-full blur-2xl" />

              <div className="relative">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-8">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Published Research</span>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent p-[2px] mb-8 shadow-lg shadow-primary/20">
                  <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center">
                    <BookOpen className="w-7 h-7 text-foreground" />
                  </div>
                </div>

                {/* Title */}
                <h4 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 leading-tight text-balance">
                  GitScope AI: A Unified Pre-Commit Intelligence Framework for Multi-Dimensional Repository Risk and Popularity Analytics in GitHub Ecosystems
                </h4>

                {/* Description */}
                <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-3xl">
                  Research publication focused on AI-driven GitHub repository analysis, repository risk evaluation, defect prediction, and repository popularity analytics. This work combines machine learning with software engineering practices to provide intelligent insights for developers.
                </p>

                {/* Research Areas */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {["AI-Driven Analysis", "Repository Risk Evaluation", "Defect Prediction", "Popularity Analytics", "GitHub Ecosystems"].map((area) => (
                    <span
                      key={area}
                      className="px-4 py-2 rounded-full bg-secondary text-muted-foreground text-sm border border-border"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <motion.a
                  href="http://ijrar.org/viewfull.php?&p_id=IJRAR26B1263"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium shadow-lg shadow-primary/25"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  View Research
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
