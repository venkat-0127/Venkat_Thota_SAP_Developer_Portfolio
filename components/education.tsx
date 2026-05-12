"use client"

import { motion } from "framer-motion"
import { GraduationCap, School, BookOpen } from "lucide-react"

const educationData = [
  {
    icon: <School className="w-6 h-6" />,
    title: "Secondary Education (10th)",
    institute: "Bharathi Vidyanikethan",
    location: "Musunuru, Eluru District, Andhra Pradesh",
    score: "563 / 600 Marks",
    year: "2019 - 2020",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Intermediate Education",
    institute: "Sri Siddhartha Junior College",
    location: "Nuzivid, Eluru District, Andhra Pradesh",
    score: "61.8%",
    year: "2020 - 2022",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "B.Tech - Artificial Intelligence & Machine Learning",
    institute: "Lingaya’s Institute of Management and Technology",
    location: "Vijayawada, Andhra Pradesh",
    score: "CGPA: 7.6 / 10",
    year: "2022 - 2026",
  },
]

export function Education() {
  return (
    <section
      id="education"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary uppercase tracking-widest text-sm font-medium mb-3">
            Education
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Academic <span className="text-primary">Journey</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            My educational background and academic achievements that shaped my
            technical and professional journey.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="glass rounded-3xl p-8 border border-border hover:border-primary/40 transition-all duration-300 shadow-lg"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                {edu.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3">
                {edu.title}
              </h3>

              {/* Institute */}
              <p className="text-primary font-medium mb-2">
                {edu.institute}
              </p>

              {/* Location */}
              <p className="text-muted-foreground mb-4">
                {edu.location}
              </p>

              {/* Score */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="font-semibold text-foreground">
                  {edu.score}
                </span>

                <span className="text-sm text-muted-foreground">
                  {edu.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}