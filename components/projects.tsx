"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Github, ExternalLink, Star, FileText } from "lucide-react"

const projects = [
  {
    title: "GitScope AI",
    subtitle:
      "A Unified Pre-Commit Intelligence Framework for Multi-Dimensional Repository Risk and Popularity Analytics in GitHub Ecosystems",

    description:
      "An AI-powered GitHub repository analytics platform that evaluates Code Quality, Repository Popularity, Defect Prediction, and Bounty Finder.",

    tech: [
      "Python",
      "FastAPI",
      "Machine Learning",
      "GitHub API",
      "React",
      "CSS",
      "JavaScript",
    ],

    github: "https://github.com/venkat-0127/gitscopeai",

    demo:
      "https://drive.google.com/file/d/1wQJhloL_YihkeJFJVUspDR2htnZZGcAL/view",

    featured: true,
    published: true,
  },

  {
    title: "Prosperity Prognosticator",

    subtitle:
      "Startup Success Prediction Using Machine Learning",

    description:
      "Built a machine learning web application using Random Forest to predict startup success probability based on funding and milestone metrics. Implemented data preprocessing, feature engineering, Flask deployment, and Bootstrap responsive UI.",

    tech: [
      "Python",
      "Scikit-learn",
      "Flask",
      "Pandas",
      "Git",
    ],

    github:
      "https://github.com/venkat-0127/Prosperity-Prognosticator",

    demo:
      "https://drive.google.com/file/d/1LkIH6IYygaG4PuaUJh5gFuJzz-Y_An83/view?usp=sharing",

    featured: true,
    published: false,
  },

  {
    title: "E-Platform for Library Resources",

    subtitle:
      "Digital Library Management System",

    description:
      "Developed a centralized digital library management platform with Admin dashboard, Student & teacher roles, Email OTP authentication, Book management workflows, and Interactive user interface.",

    tech: [
      "Java",
      "Spring Boot",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    github:
      "https://github.com/venkat-0127/digital-library",

    demo:
      "https://www.linkedin.com/posts/venkat-thota-4876b1370_projectshowcase-librarymanagementsystem-javafullstack-activity-7410312575147638785-ES2b?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFvwjGcBl7qrEphG26r61Jgtc-Nh_mfMTEg",

    featured: true,
    published: false,
  },

  {
    title: "HouseHunt",

    subtitle:
      "Finding Your Perfect Rental Home",

    description:
      "Built a full-stack rental property platform helping users search, explore, and connect with property owners. Features Property listing, Search system, Responsive UI, and Smooth user experience.",

    tech: [
      "React",
      "Node.js",
      "Full Stack",
      "Property Listing",
      "Search System",
    ],

    github:
      "https://github.com/venkat-0127/househunt-finding-your-perfect-rental-home",

    demo:
      "https://drive.google.com/file/d/1xTpe7onCGUxrA3qT5pl7RAVPEawISmor/view?usp=sharing",

    featured: true,
    published: false,
  },
]

export function Projects() {
  const ref = useRef(null)

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  })

  const containerVariants = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section
      id="projects"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >

          {/* Header */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-4">
              Projects
            </h2>

            <h3 className="text-4xl sm:text-5xl font-bold text-foreground">
              Featured <span className="gradient-text">Work</span>
            </h3>
          </motion.div>

          {/* Projects */}
          <div className="grid lg:grid-cols-2 gap-8">

            {projects.map((project) => (

              <motion.div
                key={project.title}
                variants={itemVariants}
                className={`group relative ${
                  project.featured ? "lg:col-span-2" : ""
                }`}
              >

                <div className="bg-white rounded-3xl p-8 h-full border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 relative overflow-hidden">

                  {/* Hover Gradient */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative">

                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-3 mb-6">

                      {project.featured && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-xs font-medium text-white shadow-md shadow-primary/20">
                          <Star className="w-3 h-3" />
                          Featured Project
                        </span>
                      )}

                      {project.published && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium border border-emerald-200">
                          <FileText className="w-3 h-3" />
                          Published Research
                        </span>
                      )}

                    </div>

                    {/* Title */}
                    <h4 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h4>

                    {/* Subtitle */}
                    <p className="text-sm text-primary/80 mb-4 font-medium">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tech */}
                    <div className="flex flex-wrap gap-2 mb-8">

                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground border border-border"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                    {/* Buttons */}
                    <div className="flex items-center gap-4">

                      {/* GitHub */}
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-white text-sm font-medium hover:bg-foreground/90 transition-colors shadow-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-4 h-4" />
                        View Code
                      </motion.a>

                      {/* Demo */}
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </motion.a>

                    </div>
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
