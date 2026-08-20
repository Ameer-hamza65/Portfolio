"use client";

import type React from "react";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  LinkedinIcon,
  Github,
} from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import TextScrambleLoop from "./ui/text-scramble-effect";
import { portfolioProfile } from "@/lib/portfolio-data";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Success!",
          description: "Your message has been sent successfully.",
          variant: "default",
          duration: 5000,
        });

        // Reset form after successful submission
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        // Handle server-side errors
        toast({
          title: "Error",
          description:
            data.error || "Failed to send message. Please try again.",
          variant: "destructive",
          duration: 5000,
        });
      }
    } catch (error) {
      // Handle network or other errors
      console.error("Contact form error:", error);
      toast({
        title: "Error",
        description:
          "Network error. Please check your connection and try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      value: portfolioProfile.email,
      link: `mailto:${portfolioProfile.email}`,
    },
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Phone",
      value: portfolioProfile.phone,
      link: `tel:${portfolioProfile.phone.replace(/[^0-9+]/g, "")}`,
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Location",
      value: portfolioProfile.location,
      link: `https://www.google.com/maps?q=${encodeURIComponent(portfolioProfile.location)}`,
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 bg-gray-950">
      <div className="section-container">
        <motion.h2
          id="contact-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-gradient font-grotesk mb-14"
        >
          <TextScrambleLoop text="Say Hi, Don't Be Shy" />
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
          <div className="md:col-span-1 space-y-4 sm:space-y-6" role="region" aria-label="Contact information and social links">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center border border-white/10 hover:border-blue-400/50 hover:shadow-glow-sm transition-all duration-300">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 mr-4 border border-blue-500/20 shadow-inner flex-shrink-0" aria-hidden="true">
                    {info.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white text-sm sm:text-base font-grotesk">{info.title}</h3>
                    <a
                      href={info.link}
                      aria-label={`Contact via ${info.title}: ${info.value}`}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-xs sm:text-sm text-gray-400 hover:text-blue-400 transition-colors break-all font-medium block mt-0.5"
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-6"
            >
              <h3 className="font-bold font-grotesk text-lg mb-4 text-white">Connect With Me</h3>
              <div className="flex space-x-3" role="group" aria-label="Social media profiles">
                <motion.a
                  href={portfolioProfile.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Ameer's GitHub profile (opens in new tab)"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl hover:bg-blue-500/20 hover:border-blue-400/50 transition-all flex items-center justify-center shadow-sm"
                >
                  <Github className="h-5 w-5 text-white" aria-hidden="true" />
                </motion.a>
                <motion.a
                  href={portfolioProfile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Ameer's LinkedIn profile (opens in new tab)"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl hover:bg-blue-500/20 hover:border-blue-400/50 transition-all flex items-center justify-center shadow-sm"
                >
                  <LinkedinIcon className="h-5 w-5 text-white" aria-hidden="true" />
                </motion.a>
                <motion.a
                  href={portfolioProfile.socialLinks.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Ameer's LeetCode profile (opens in new tab)"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl hover:bg-blue-500/20 hover:border-blue-400/50 transition-all flex items-center justify-center shadow-sm"
                >
                  <SiLeetcode className="h-5 w-5 text-white" aria-hidden="true" />
                </motion.a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6" aria-label="Send message form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Mercer"
                      className="bg-white/[0.04] backdrop-blur-md border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 text-white rounded-xl py-3 text-sm placeholder:text-gray-500 transition-all"
                      required
                      aria-required="true"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">
                      Your Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="founder@nextbigthing.ai"
                      className="bg-white/[0.04] backdrop-blur-md border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 text-white rounded-xl py-3 text-sm placeholder:text-gray-500 transition-all"
                      required
                      aria-required="true"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    className="bg-white/[0.04] backdrop-blur-md border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 text-white rounded-xl py-3 text-sm placeholder:text-gray-500 transition-all"
                    required
                    aria-required="true"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, idea, or role..."
                    className="bg-white/[0.04] backdrop-blur-md border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 text-white rounded-xl p-4 text-sm placeholder:text-gray-500 min-h-[150px] transition-all"
                    required
                    aria-required="true"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-semibold py-3.5 rounded-xl shadow-glow-sm hover:shadow-glow-md hover:scale-[1.01] transition-all text-sm sm:text-base"
                  disabled={isSubmitting}
                  aria-label="Send message"
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
