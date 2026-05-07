"use client"

import { AnimatedSection } from "./animated-section"
import { Quote } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-8">
          <AnimatedSection direction="left">
            <h2 className="text-sm font-mono text-primary uppercase tracking-wider">About</h2>
          </AnimatedSection>
          <div className="space-y-6">
            <AnimatedSection delay={100}>
              <p className="text-lg text-foreground leading-relaxed">
                I'm <span className="text-primary font-medium">Abdullah Arshad</span>, a Final-year Computer Science student at
                COMSATS University Islamabad. I specialize in building end-to-end Machine Learning pipelines and cross-platform
                mobile applications. My technical portfolio demonstrates proficiency in everything from dataset preprocessing
                and model optimization using TensorFlow and Scikit-learn, to developing the mobile-first UIs that make these
                models accessible using Flutter and React Native.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="relative p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/20">
                <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/20" />
                <blockquote className="text-lg italic text-foreground text-center px-8">
                  "Concepts are seeds, but action is the soil where they flourish."
                </blockquote>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <p className="text-muted-foreground leading-relaxed">
                I am actively seeking opportunities in <span className="text-foreground font-medium">AI/ML Engineering</span>,{" "}
                <span className="text-foreground font-medium">Mobile Development</span>, or{" "}
                <span className="text-foreground font-medium">Data Science</span>. I thrive on translating theoretical
                concepts into tangible, production-ready systems and am eager to join a team where I can contribute to
                impactful products while continuously expanding my technical expertise.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
