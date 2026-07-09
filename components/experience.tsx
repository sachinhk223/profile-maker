"use client";

import { motion, Variants } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { profileData } from "@/data/profile";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export function Experience() {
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
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[-10%] w-[35%] h-[35%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-muted-foreground/10 blur-[130px]" />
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
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Work Experience</h2>
            <div className="h-1 w-20 bg-primary mt-3 rounded-full mx-auto" />
            <p className="text-muted-foreground/90 mt-4 leading-relaxed font-sans text-base sm:text-lg">
              Over a decade of core experience developing robust software architectures, network protocol simulators, and advanced 5G NR test systems.
            </p>
          </motion.div>

          {/* Timeline Layout */}
          <div className="relative border-l border-border/80 max-w-4xl mx-auto pl-6 md:pl-8 flex flex-col gap-12">
            {profileData.experience.map((exp, idx) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline node */}
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 size-4 rounded-full border-[3px] border-primary bg-background ring-4 ring-background" />

                <Card className="border border-border/40 shadow-sm bg-background/50 hover:bg-background/80 hover:border-border transition-all duration-300 backdrop-blur-sm group">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-col gap-1">
                        <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
                          {exp.role}
                        </CardTitle>
                        <CardDescription className="text-sm font-semibold text-primary/95 flex items-center gap-1">
                          <Briefcase className="size-3.5" />
                          {exp.company}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs text-muted-foreground font-medium">
                        <span className="flex items-center gap-1 bg-secondary/60 px-2.5 py-1 rounded border border-border/30">
                          <Calendar className="size-3" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5 pl-1 sm:pl-0">
                          <MapPin className="size-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    {exp.description && (
                      <p className="text-sm text-muted-foreground/95 leading-relaxed font-sans italic border-l-2 border-border/40 pl-3">
                        {exp.description}
                      </p>
                    )}
                    <ul className="list-none flex flex-col gap-2">
                      {exp.highlights.map((bullet, idx) => (
                        <li key={idx} className="text-xs sm:text-sm text-muted-foreground/80 leading-relaxed font-sans flex items-start gap-2">
                          <span className="text-primary mt-1 text-[8px]">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="px-2.5 py-0.5 text-[10px] font-medium bg-secondary/40 text-secondary-foreground border border-border/20 group-hover:bg-secondary/70 transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
