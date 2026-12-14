'use client';

import { Mail, Linkedin, FileText, Briefcase, GraduationCap, Award, Heart } from "lucide-react"
import { motion, MotionConfig } from "framer-motion"
import Resume from "@/components/Resume"
import Projects from "@/components/Projects"
import { ScrollProgress, Glow, Letters, Parallax } from "@/components/Effects"
import SmoothScroll from "@/components/SmoothScroll"
import Script from "next/script"

export default function Portfolio() {
  const currentYear = new Date().getFullYear()

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Aya Naser Saadoon",
    "jobTitle": "Co-founder & Technical Lead",
    "url": "https://ayanaser.com",
    "email": "Ayoa.naser96@gmail.com",
    "telephone": "+964-783-889-6681",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Baghdad",
      "addressCountry": "IQ"
    },
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "Iraqia University",
      "department": "Computer Engineering"
    },
    "knowsAbout": [
      "Operations Management",
      "Team Leadership",
      "Database Management",
      "Programming",
      "Project Management",
      "HR Management",
      "Oracle Database",
      "SQL",
      "Mobile App Development"
    ],
    "worksFor": {
      "@type": "Organization",
      "name": "UTU Engineer"
    },
    "sameAs": [
      "https://www.linkedin.com/in/aya-naser-093875231/"
    ]
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
  }
  
  return (
    <MotionConfig reducedMotion="user">
    <SmoothScroll>
      <ScrollProgress />
      <Glow />
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="relative z-10 min-h-screen bg-transparent">
      <motion.header 
        className="container mx-auto px-6 py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            className="w-12 h-12 rounded-full overflow-hidden ring-1 ring-border/50"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img src="/header-icon.webp" alt="Aya Naser" className="w-full h-full object-cover" />
          </motion.div>
          <div className="flex items-center gap-4 md:gap-8">
            <a href="#projects" className="text-sm font-medium hover:text-primary">Projects</a>
            <motion.a
              href="https://www.linkedin.com/in/aya-naser-093875231/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </motion.a>
            <motion.a
              href="mailto:Ayoa.naser96@gmail.com"
              className="px-5 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all shadow-sm hover:shadow-md text-sm font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact me
            </motion.a>
          </div>
        </div>
      </motion.header>

      {/* Hero Section - 80vh */}
      <section className="container mx-auto px-6 flex items-center min-h-[65vh]">
        <Parallax className="max-w-7xl mx-auto w-full">
          <div className="mb-16">
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-lg font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Co-founder and Technical Lead at UTU Engineer, building web, mobile and AI platforms, with a background in full stack development and operations management.
            </motion.p>
            <motion.h1 
              className="text-[4rem] md:text-[5.5rem] lg:text-[7rem] font-semibold text-foreground leading-[0.95] tracking-tight mb-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Letters text="Aya Naser" />
            </motion.h1>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <motion.h2 
              className="text-5xl md:text-6xl lg:text-[5rem] font-semibold text-foreground leading-[1.1]"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Co-founder &
              <br />
              Technical Lead
            </motion.h2>
            
            <motion.div 
              className="text-left md:text-right pb-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="text-base text-muted-foreground font-light mb-0.5">Get in touch</p>
              <p className="text-base text-muted-foreground font-light mb-4">with me</p>
              <a
                href="mailto:Ayoa.naser96@gmail.com"
                className="text-base text-primary hover:text-primary/80 transition-colors font-medium break-all"
              >
                Ayoa.naser96@gmail.com
              </a>
            </motion.div>
          </div>
        </Parallax>
      </section>

      {/* Profile Cards Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="grid lg:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div className="grid grid-cols-2 gap-4" variants={fadeInUp} transition={{ duration: 0.6 }}>
              <motion.div 
                className="row-span-2 bg-card rounded-[1.5rem] overflow-hidden shadow-sm border border-border/50"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img src="/aya-profile.jpg" alt="Aya Naser" className="w-full h-full object-cover object-top" />
              </motion.div>

              <motion.a
                href="mailto:Ayoa.naser96@gmail.com"
                className="flex flex-col items-start justify-center gap-2 p-6 bg-primary text-white rounded-[1.5rem] hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="text-xs opacity-90 font-light">Ayoa.naser96@gmail.com</p>
                </div>
              </motion.a>

              {/* LinkedIn Card */}
              <motion.a
                href="https://www.linkedin.com/in/aya-naser-093875231/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-start justify-center gap-2 p-6 bg-card rounded-[1.5rem] shadow-sm border border-border/50 hover:bg-secondary transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">LinkedIn</p>
                </div>
              </motion.a>
            </motion.div>

            <motion.div className="grid grid-cols-2 gap-4 auto-rows-[140px]" variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}>
              <motion.div 
                className="col-span-2 bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 flex flex-col justify-between hover:shadow-md transition-all"
                whileHover={{ y: -5 }}
              >
                <div>
                  <Briefcase className="w-6 h-6 text-primary mb-3" />
                  <h3 className="text-base font-semibold text-foreground mb-1">Co-founder & Technical Lead</h3>
                  <p className="text-xs text-muted-foreground font-light">UTU Engineer</p>
                </div>
                <p className="text-xs text-muted-foreground font-light">Jan 2026 - Present</p>
              </motion.div>

              <motion.div 
                className="bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 flex flex-col justify-between hover:shadow-md transition-all"
                whileHover={{ y: -5 }}
              >
                <div>
                  <GraduationCap className="w-6 h-6 text-primary mb-3" />
                  <h3 className="text-sm font-semibold text-foreground mb-1">Computer Engineering</h3>
                  <p className="text-xs text-muted-foreground font-light">Iraqia University</p>
                </div>
              </motion.div>

              <motion.div 
                className="bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 flex flex-col justify-between hover:shadow-md transition-all"
                whileHover={{ y: -5 }}
              >
                <div>
                  <Award className="w-6 h-6 text-primary mb-3" />
                  <h3 className="text-sm font-semibold text-foreground mb-1">7+ Certifications</h3>
                  <p className="text-xs text-muted-foreground font-light">HR, Leadership, Database</p>
                </div>
              </motion.div>

              <motion.div 
                className="col-span-2 bg-gradient-to-br from-primary/10 to-primary/5 rounded-[1.5rem] p-6 shadow-sm border border-primary/20 flex items-center justify-between hover:shadow-md transition-all"
                whileHover={{ y: -5 }}
              >
                <div>
                  <Heart className="w-6 h-6 text-primary mb-3" />
                  <h3 className="text-base font-semibold text-foreground mb-1">Volunteer Work</h3>
                  <p className="text-xs text-muted-foreground font-light">3 Years with Code for Iraq</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex gap-4 mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.a
              href="mailto:Ayoa.naser96@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-sm font-semibold">Contact me</span>
            </motion.a>
            <motion.a
              href="/aya.pdf"
              download="Aya_Naser_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-card rounded-full shadow-sm border border-border/50 hover:bg-secondary transition-all hover:shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm font-semibold">Resume</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Projects />
      <Resume />

      <section className="container mx-auto px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12">
            Certifications
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]">
              <div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">Human Resource Management</h3>
                <p className="text-xs text-muted-foreground font-light">Cambridge International</p>
              </div>
            </div>

            <div className="bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]">
              <div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">Leadership Training</h3>
                <p className="text-xs text-muted-foreground font-light">WFP - ELITS</p>
              </div>
            </div>

            <div className="bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]">
              <div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">Oracle Database</h3>
                <p className="text-xs text-muted-foreground font-light">IEEE Leadership</p>
              </div>
            </div>

            <div className="md:col-span-2 bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]">
              <div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">Database & Programming</h3>
                <p className="text-xs text-muted-foreground font-light mb-2">Mobile App Development - WFP</p>
                <p className="text-xs text-foreground/70 font-light">
                  Comprehensive training in database management and mobile application development
                </p>
              </div>
            </div>

            <div className="bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]">
              <div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">Communication Skills</h3>
                <p className="text-xs text-muted-foreground font-light">IUBH/SRH University</p>
              </div>
            </div>

            <div className="md:col-span-2 bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]">
              <div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">English Course Certificate</h3>
                <p className="text-xs text-muted-foreground font-light">LSC Malta</p>
              </div>
            </div>

            <div className="bg-card rounded-[1.5rem] p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]">
              <div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">Microsoft Office</h3>
                <p className="text-xs text-muted-foreground font-light">Zain Iraq</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <motion.footer 
        className="border-t border-border/50 bg-secondary/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground font-light">© {currentYear} Aya Naser Saadoon. Based in Baghdad, Iraq.</p>
            <div className="flex items-center gap-6">
              <a
                href="tel:07838896681"
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-light"
              >
                07838896681
              </a>
              <a
                href="mailto:Ayoa.naser96@gmail.com"
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-light"
              >
                Ayoa.naser96@gmail.com
              </a>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
    </SmoothScroll>
    </MotionConfig>
  )
}
