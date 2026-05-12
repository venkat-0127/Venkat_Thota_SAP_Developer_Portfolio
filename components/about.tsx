"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, Mail, Phone, Briefcase, GraduationCap } from "lucide-react"

export function About() {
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-sm font-medium text-primary tracking-wider uppercase mb-4">About Me</h2>
            <h3 className="text-4xl sm:text-5xl font-bold text-foreground">
              Crafting <span className="gradient-text">Intelligent</span> Solutions
            </h3>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Info Cards */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              {/* Location Card */}
              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground font-medium">Andhra Pradesh, India</p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:venkatthota0127@gmail.com" className="text-foreground font-medium hover:text-primary transition-colors">
                      venkatthota0127@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href="tel:+919381959926" className="text-foreground font-medium hover:text-primary transition-colors">
                      +91 9381959926
                    </a>
                  </div>
                </div>
              </div>

              {/* Status Card */}
              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-foreground font-medium">Open to Full-Time Opportunities</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 lg:p-10 border border-border shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase className="w-6 h-6 text-primary" />
                  <h4 className="text-xl font-semibold text-foreground">Professional Summary</h4>
                </div>

                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    B.Tech graduate With GPA 3.04/4 specializing in <span className="text-primary font-medium">Artificial Intelligence & Machine Learning</span> with strong expertise in Java Full Stack Development, Spring Boot, REST APIs, MySQL, HTML, CSS, JavaScript, SAP Fiori, and SAP BTP.
                  </p>

                  <p>
                    Developed multiple AI-powered and scalable web applications including GitScope AI, startup success prediction systems, digital library platforms, and rental property solutions. Experienced in integrating machine learning models with modern full-stack technologies and cloud-based applications.
                  </p>

                  <p>
                    Passionate about building intelligent and enterprise-level software solutions by combining AI/ML with modern development technologies. Actively exploring opportunities in AI engineering, SAP technologies, and full-stack development.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-border">
                  <div className="text-center">
                    <p className="text-3xl font-bold gradient-text">4+</p>
                    <p className="text-sm text-muted-foreground mt-1">Projects</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold gradient-text">2</p>
                    <p className="text-sm text-muted-foreground mt-1">Internships</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold gradient-text">1</p>
                    <p className="text-sm text-muted-foreground mt-1">Publication</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
