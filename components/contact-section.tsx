"use client"

import { Mail, Linkedin, Github, MapPin, Send } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "./animated-section"

const contactLinks = [
  {
    name: "Email",
    value: "abdullaharshadd5432@gmail.com",
    href: "mailto:abdullaharshadd5432@gmail.com",
    icon: Mail,
  },
  {
    name: "LinkedIn",
    value: "Abdullah Arshad",
    href: "https://www.linkedin.com/in/abdullah-arshad-464178377",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    value: "github.com/AbdullahArshad21",
    href: "https://github.com/AbdullahArshad21",
    icon: Github,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-8">
          <AnimatedSection direction="left">
            <h2 className="text-sm font-mono text-primary uppercase tracking-wider">Contact</h2>
          </AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <AnimatedSection delay={100}>
                <div className="space-y-4">
                  <p className="text-2xl text-foreground font-medium text-balance">
                    Interested in working together or have a project in mind?
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    I'm always open to discussing new opportunities, collaborations, or just having a chat about
                    technology and software development. Feel free to reach out!
                  </p>
                </div>
              </AnimatedSection>

              <div className="flex flex-col gap-4">
                {contactLinks.map((link, index) => (
                  <AnimatedSection key={link.name} delay={200 + index * 100} direction="right">
                    <Link
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 p-4 rounded-lg hover:bg-card transition-all duration-300 hover:translate-x-2"
                    >
                      <div className="p-2 bg-secondary rounded-lg group-hover:bg-primary/10 transition-colors group-hover:rotate-12 duration-300">
                        <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{link.name}</p>
                        <p className="text-foreground group-hover:text-primary transition-colors">{link.value}</p>
                      </div>
                    </Link>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection delay={500}>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} />
                  <span>Open to remote opportunities worldwide</span>
                </div>
              </AnimatedSection>
            </div>

            {/* Form Side */}
            <AnimatedSection delay={600} direction="right">
               <form action="https://formspree.io/f/replace_with_your_formspree_id" method="POST" className="space-y-5 bg-card/50 p-8 rounded-2xl border border-border shadow-sm">
                  <h3 className="text-xl font-medium text-foreground mb-2">Send a message</h3>
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</label>
                    <input type="text" id="name" name="name" required placeholder="John Doe" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</label>
                    <input type="email" id="email" name="email" required placeholder="john@example.com" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
                    <textarea id="message" name="message" required rows={4} placeholder="How can I help you?" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground resize-none transition-all" />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4 py-6">
                    <Send size={18} className="mr-2" />
                    Send Message
                  </Button>
               </form>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
