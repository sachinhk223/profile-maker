"use client";

import { motion, Variants } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { profileData } from "@/data/profile";
import { Award, Code2, Cpu, Settings, ShieldCheck } from "lucide-react";

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  const categoryIcons = [
    <Cpu key="cpu" className="size-5 text-primary" />,
    <Code2 key="code" className="size-5 text-primary" />,
    <Settings key="settings" className="size-5 text-primary" />,
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute bottom-[10%] left-0 w-[40%] h-[40%] rounded-full bg-accent/20 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-16"
        >
          {/* Section Heading */}
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Skills & Certifications</h2>
            <div className="h-1 w-20 bg-primary mt-3 rounded-full mx-auto" />
            <p className="text-muted-foreground/90 mt-4 leading-relaxed font-sans text-base sm:text-lg">
              A comprehensive view of my technical skills in telecom protocol development, systems engineering, programming languages, and industry certifications.
            </p>
          </motion.div>

          {/* Grid Layout for Skills */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {profileData.skills.map((category, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="h-full border border-border/40 shadow-sm bg-background/60 hover:bg-background/90 hover:border-border transition-all duration-300 backdrop-blur-sm group">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2.5 font-bold">
                      {categoryIcons[idx] || <Code2 className="size-5 text-primary" />}
                      {category.title}
                    </CardTitle>
                    <CardDescription>
                      Expertise in {category.title.toLowerCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="px-3 py-1 text-xs font-semibold bg-secondary/50 text-secondary-foreground border border-border/30 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-350 cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Certifications Section */}
          <motion.div variants={itemVariants} className="flex flex-col gap-8 mt-4">
            <div className="text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold flex items-center justify-center md:justify-start gap-2.5">
                <Award className="size-6 text-primary" />
                Professional Certifications
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
                Verified achievements in Cloud (AWS & Azure), Testing methodologies (ISTQB), and programming tools.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {profileData.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col gap-3 p-4 bg-background border border-border/40 rounded-xl hover:border-primary/50 shadow-sm transition-all duration-350 bg-background/50 backdrop-blur-sm"
                >
                  <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-350">
                    <ShieldCheck className="size-4.5" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold tracking-tight text-foreground/90 font-sans leading-snug">
                    {cert.name}
                  </h4>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
