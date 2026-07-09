"use client";

import { motion, Variants } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { profileData } from "@/data/profile";
import { BookOpen, Globe, GraduationCap } from "lucide-react";

export function About() {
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
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  return (
    <section id="about" className="py-24 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[20%] right-0 w-[40%] h-[40%] rounded-full bg-accent/20 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-12"
        >
          {/* Section Heading */}
          <motion.div variants={itemVariants} className="text-center md:text-left max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">About Me</h2>
            <div className="h-1 w-20 bg-primary mt-3 rounded-full mx-auto md:mx-0" />
            <p className="text-muted-foreground/90 mt-4 leading-relaxed font-sans text-base sm:text-lg">
              A brief overview of my professional trajectory, academic background, and language proficiencies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Biography / Summary */}
            <motion.div variants={itemVariants} className="lg:col-span-7 flex flex-col gap-6">
              <Card className="border border-border/40 shadow-sm bg-background/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <GraduationCap className="size-5 text-primary" />
                    Professional Biography
                  </CardTitle>
                  <CardDescription>
                    My core expertise and background in systems engineering
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-muted-foreground/80 leading-relaxed font-sans text-sm sm:text-base flex flex-col gap-4">
                  <p>{profileData.summary}</p>
                  <p>
                    Throughout my career, I have straddled both research and implementation,
                    converting complex physical communications standards (like 3GPP LTE and 5G-NR)
                    into solid, optimized, and testable system-level software configurations and architectures.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right column: Education & Languages */}
            <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-8">
              {/* Education */}
              <Card className="border border-border/40 shadow-sm bg-background/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <BookOpen className="size-5 text-primary" />
                    Education
                  </CardTitle>
                  <CardDescription>
                    My academic training in Munich and India
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                  {profileData.education.map((edu, idx) => (
                    <div key={idx} className="relative pl-6 border-l-2 border-border/60 last:pb-0 pb-4">
                      <div className="absolute -left-[7px] top-[4px] size-3 rounded-full bg-primary" />
                      <h4 className="text-sm font-semibold tracking-tight text-foreground">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-muted-foreground font-medium mt-0.5">
                        {edu.institution}
                      </p>
                      <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-semibold bg-secondary/80 text-secondary-foreground rounded border border-border/40">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Languages */}
              <Card className="border border-border/40 shadow-sm bg-background/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Globe className="size-5 text-primary" />
                    Languages
                  </CardTitle>
                  <CardDescription>
                    Communication skills across different languages
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2.5">
                  {profileData.languages.map((lang, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col gap-1 items-start bg-secondary/40 border border-border/30 rounded-lg px-3 py-2 text-xs w-[calc(50%-6px)]"
                    >
                      <span className="font-semibold text-foreground">{lang.name}</span>
                      <span className="text-[10px] text-muted-foreground">{lang.proficiency}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
