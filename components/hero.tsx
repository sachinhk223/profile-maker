"use client";

import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Linkedin, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-background"
    >
      {/* Premium Visual Highlights (Backdrop Gradients) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] dark:bg-primary/5" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[55%] h-[55%] rounded-full bg-muted-foreground/10 blur-[130px] dark:bg-muted-foreground/5" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 z-10 flex flex-col items-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl flex flex-col gap-6"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <Badge
              variant="outline"
              className="px-4 py-1.5 text-xs font-semibold rounded-full border border-primary/20 bg-primary/5 text-primary flex items-center gap-1.5"
            >
              <span className="size-2 rounded-full bg-green-500 animate-pulse" />
              Currently: {profileData.experience[0].role} @ {profileData.experience[0].company}
            </Badge>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight"
          >
            <span className="bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
              {profileData.name}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-medium text-muted-foreground tracking-tight"
          >
            {profileData.title}
          </motion.h2>

          {/* Short Tagline / Intro */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground/80 leading-relaxed font-sans"
          >
            Over 10 years of software development and technical leadership in the
            telecommunications industry. Specializing in advanced 5G-NR & LTE physical layers,
            complex systems engineering, performance optimization, and reliable C++/Python systems.
          </motion.p>

          {/* Core Technical Pill Tags */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-2 mt-2"
          >
            {["C++", "Python", "5G-NR", "LTE Protocol Stack", "Systems Architecture", "CI/CD"].map((tech) => (
              <Badge key={tech} variant="secondary" className="px-3 py-1 text-xs font-medium bg-secondary/60 hover:bg-secondary border border-border/20">
                {tech}
              </Badge>
            ))}
          </motion.div>

          {/* Actions CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto rounded-full font-semibold cursor-pointer shadow-md hover:shadow-lg transition-all group"
              onClick={() => handleScrollTo("#experience")}
            >
              View Experience
              <ArrowRight className="size-4 ml-1.5 transition-transform group-hover:translate-x-1" data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto rounded-full font-semibold border-border/80 bg-background/50 hover:bg-accent/30 cursor-pointer transition-all"
              onClick={() => handleScrollTo("#contact")}
            >
              Get in Touch
            </Button>
          </motion.div>

          {/* Socials / Direct Contacts in Hero */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center gap-6 mt-8 text-muted-foreground"
          >
            <a
              href={`mailto:${profileData.contact.email}`}
              className="hover:text-foreground transition-colors p-2 rounded-full hover:bg-accent/40"
              title="Email Sachin"
            >
              <Mail className="size-5" />
            </a>
            <a
              href={profileData.contact.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors p-2 rounded-full hover:bg-accent/40"
              title="LinkedIn Profile"
            >
              <Linkedin className="size-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1.5 h-6 bg-muted-foreground/30 rounded-full"
        >
          <div className="w-1.5 h-2 bg-foreground rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
