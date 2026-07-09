"use client";

import * as React from "react";
import { motion, Variants } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { toast } from "sonner";
import { Mail, Phone, Linkedin, MapPin, Send, Loader2 } from "lucide-react";
import { profileData } from "@/data/profile";

export function Contact() {
  const [formData, setFormData] = React.useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = React.useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
      isValid = false;
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters long.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate sending message
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    toast.success("Message sent successfully!", {
      description: "Thank you for reaching out, Sachin will contact you shortly.",
    });

    // Reset Form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[30%] right-[-10%] w-[35%] h-[35%] rounded-full bg-primary/15 blur-[120px] dark:bg-primary/5" />
        <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-muted-foreground/15 blur-[120px] dark:bg-muted-foreground/5" />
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
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Get In Touch</h2>
            <div className="h-1 w-20 bg-primary mt-3 rounded-full mx-auto" />
            <p className="text-muted-foreground/90 mt-4 leading-relaxed font-sans text-base sm:text-lg">
              Have a technical project, consultation inquiry, or just want to connect? Send a message and let's get in touch.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto w-full">
            {/* Contact Details Column */}
            <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-4">
              <Card className="border border-border/40 shadow-sm bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-foreground">Contact Information</CardTitle>
                  <CardDescription>Direct communication channels</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                  {/* Phone */}
                  <a
                    href={`tel:${profileData.contact.phone}`}
                    className="flex items-center gap-4 group p-1.5 rounded-lg hover:bg-accent/40 transition-colors"
                  >
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Phone className="size-4.5" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Phone</span>
                      <span className="text-sm font-semibold text-foreground/90">{profileData.contact.phone}</span>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${profileData.contact.email}`}
                    className="flex items-center gap-4 group p-1.5 rounded-lg hover:bg-accent/40 transition-colors"
                  >
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Mail className="size-4.5" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Email</span>
                      <span className="text-sm font-semibold text-foreground/90 break-all">{profileData.contact.email}</span>
                    </div>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={profileData.contact.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group p-1.5 rounded-lg hover:bg-accent/40 transition-colors"
                  >
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Linkedin className="size-4.5" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">LinkedIn</span>
                      <span className="text-sm font-semibold text-foreground/90 break-all">{profileData.contact.linkedInText}</span>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 p-1.5">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <MapPin className="size-4.5" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Location</span>
                      <span className="text-sm font-semibold text-foreground/90">{profileData.contact.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form Column */}
            <motion.div variants={itemVariants} className="lg:col-span-7">
              <Card className="border border-border/40 shadow-sm bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-foreground">Send Message</CardTitle>
                  <CardDescription>I will get back to you as soon as possible</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} noValidate>
                    <FieldGroup>
                      {/* Name Field */}
                      <Field data-invalid={!!errors.name}>
                        <FieldLabel htmlFor="name">Name</FieldLabel>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          aria-invalid={!!errors.name}
                          disabled={isSubmitting}
                          className="w-full bg-background/50 border-border/60 focus-visible:ring-primary/50"
                        />
                        {errors.name && <FieldError>{errors.name}</FieldError>}
                      </Field>

                      {/* Email Field */}
                      <Field data-invalid={!!errors.email}>
                        <FieldLabel htmlFor="email">Email</FieldLabel>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          aria-invalid={!!errors.email}
                          disabled={isSubmitting}
                          className="w-full bg-background/50 border-border/60 focus-visible:ring-primary/50"
                        />
                        {errors.email && <FieldError>{errors.email}</FieldError>}
                      </Field>

                      {/* Message Field */}
                      <Field data-invalid={!!errors.message}>
                        <FieldLabel htmlFor="message">Message</FieldLabel>
                        <Textarea
                          id="message"
                          placeholder="How can I help you?"
                          value={formData.message}
                          onChange={handleInputChange}
                          aria-invalid={!!errors.message}
                          disabled={isSubmitting}
                          rows={5}
                          className="w-full bg-background/50 border-border/60 focus-visible:ring-primary/50 resize-y min-h-[120px]"
                        />
                        {errors.message && <FieldError>{errors.message}</FieldError>}
                      </Field>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full mt-2 font-semibold cursor-pointer shadow-sm relative"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="size-4 mr-2 animate-spin animate-infinite" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <Send className="size-4 mr-2" data-icon="inline-start" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </FieldGroup>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
