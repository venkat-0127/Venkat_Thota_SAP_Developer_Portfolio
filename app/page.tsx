import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Publication } from "@/components/publication"
import { Experience } from "@/components/experience"
import { Certifications } from "@/components/certifications"
import { Education } from "@/components/education"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Publication />
      <Experience />
      <Certifications />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
