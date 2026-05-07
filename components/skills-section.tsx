"use client"

import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "./animated-section"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "Dart"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "TensorFlow",
      "Keras",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Computer Vision",
      "CNNs",
      "Data Analysis"
    ],
  },
  {
    title: "Web Development",
    skills: [
      "React",
      "Next.js",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Tailwind CSS"
    ],
  },
  {
    title: "Mobile Development",
    skills: [
      "React Native",
      "Flutter",
      "Firebase"
    ],
  },
  {
    title: "Database & Cloud",
    skills: ["PostgreSQL", "Supabase", "MongoDB", "Vercel", "Hugging Face"],
  },
  {
    title: "Tools",
    skills: ["Git", "Docker", "Jupyter", "Postman", "Figma"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-8">
          <AnimatedSection direction="left">
            <h2 className="text-sm font-mono text-primary uppercase tracking-wider">Skills</h2>
          </AnimatedSection>
          <div className="space-y-8">
            {skillCategories.map((category, categoryIndex) => (
              <AnimatedSection key={category.title} delay={categoryIndex * 100}>
                <div className="space-y-3">
                  <h3 className="text-foreground font-medium">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-secondary/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all cursor-default hover:scale-105 hover:-translate-y-0.5"
                        style={{ animationDelay: `${skillIndex * 50}ms` }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
