"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, Github, Linkedin, Send, Phone, MapPin } from "lucide-react"
import emailjs from "@emailjs/browser"

export function Contact() {
  const ref = useRef(null)

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  })

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  // EMAIL FUNCTION
  const sendEmail = async (e: any) => {
    e.preventDefault()

    try {

      // MAIN EMAIL TO YOU
      await emailjs.sendForm(
        "service_4f77r5k",
        "template_kmrebdp",
        e.target,
        "lUAPQlteGz1Szg5yQ"
      )

      // AUTO REPLY TO VISITOR
      await emailjs.sendForm(
        "service_4f77r5k",
        "template_cjbqul6",
        e.target,
        "lUAPQlteGz1Szg5yQ"
      )

      alert("Message sent successfully!")

      setFormState({
        name: "",
        email: "",
        message: "",
      })

    } catch (error) {

      console.log(error)

      alert("Failed to send message.")
    }
  }

  const containerVariants = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
      },
    },
  }

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/venkat-0127",
      icon: Github,
    },

    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/venkat-thota-4876b1370",
      icon: Linkedin,
    },

    {
      name: "Email",
      href: "mailto:venkatthota0127@gmail.com",
      icon: Mail,
    },
  ]

  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
    >

      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-r from-primary/5 via-transparent to-accent/5 rounded-full blur-[150px]" />
      </div>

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
              Contact
            </h2>

            <h3 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h3>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind or want to discuss opportunities?
              I&apos;d love to hear from you.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12">

            {/* LEFT SIDE */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 space-y-8"
            >

              {/* EMAIL */}
              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">
                      Email
                    </p>

                    <a
                      href="mailto:venkatthota0127@gmail.com"
                      className="text-foreground font-medium hover:text-primary transition-colors"
                    >
                      venkatthota0127@gmail.com
                    </a>
                  </div>

                </div>
              </div>

              {/* PHONE */}
              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">
                      Phone
                    </p>

                    <a
                      href="tel:+919381959926"
                      className="text-foreground font-medium hover:text-primary transition-colors"
                    >
                      +91 9381959926
                    </a>
                  </div>

                </div>
              </div>

              {/* LOCATION */}
              <div className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">
                      Location
                    </p>

                    <p className="text-foreground font-medium">
                      Andhra Pradesh, India
                    </p>
                  </div>

                </div>
              </div>

              {/* SOCIAL LINKS */}
              <div className="flex gap-4 pt-4">

                {socialLinks.map((link) => (

                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <link.icon className="w-5 h-5" />
                  </motion.a>

                ))}

              </div>
            </motion.div>

            {/* FORM */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-3"
            >

              <form
                onSubmit={sendEmail}
                className="bg-white rounded-2xl p-8 border border-border shadow-sm"
              >

                <div className="grid sm:grid-cols-2 gap-6 mb-6">

                  {/* NAME */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Name
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="from_name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          name: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="from_email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          email: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                </div>

                {/* MESSAGE */}
                <div className="mb-6">

                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        message: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all resize-none"
                    placeholder="Your message..."
                    required
                  />

                </div>

                {/* BUTTON */}
                <motion.button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium text-lg shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </motion.button>

              </form>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}