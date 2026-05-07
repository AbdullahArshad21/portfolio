"use client"

import { GraduationCap, Briefcase, Calendar, MapPin } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const education = [
  {
    degree: "Bachelor of Science (BS) in Computer Science",
    institution: "COMSATS University Islamabad, Abbottabad Campus",
    location: "Abbottabad, Pakistan",
    period: "2022 — 2026",
    description:
      "Specializing in AI/ML and Mobile Development. Relevant Coursework: Machine Learning, Deep Learning, Mobile App Development, Data Structures, Algorithms. CGPA: [Your CGPA]",
    highlights: ["AI/ML Focus", "Mobile Development", "Data Science", "Problem Solving"],
  },
  {
    degree: "Intermediate in Pre-Engineering, Science (Mathematics)",
    institution: "Punjab Group Of Colleges",
    location: "Rawalpindi, Pakistan",
    period: "Apr 2020 — May 2022",
    description:
      "Completed intermediate studies with strong focus on Mathematics and Science subjects.",
    highlights: ["Grade: A+"],
  },
  {
    degree: "Matriculation, Science (Biology)",
    institution: "Cadet College Skardu",
    location: "Skardu, Pakistan",
    period: "Mar 2018 — Apr 2020",
    description: "Completed secondary education with foundation in Science and Mathematics.",
    highlights: ["Grade: A1"],
  },
]

const experience = [
  {
    title: "Machine Learning Engineer",
    company: "Freelance",
    location: "Remote",
    period: "May 2024 — Present",
    description:
      "Designed and deployed end-to-end machine learning models using Python and Scikit-learn for classification and regression tasks including salary prediction and student performance analysis.",
    skills: ["Python", "Scikit-learn", "ML Algorithms", "Data Analysis", "Model Optimization"],
  },
  {
    title: "Machine Learning Model Developer",
    company: "Freelancer.com",
    location: "Remote",
    period: "Mar 2023 — May 2025",
    description:
      "Developed and fine-tuned ML models for predictive analytics, including student performance prediction and salary forecasting using Python, Scikit-learn, and Jupyter Notebook.",
    skills: ["ML Algorithms", "Python", "Predictive Analytics", "Data Preprocessing", "Scikit-learn"],
  },
  {
    title: "Mobile Application Developer (Flutter)",
    company: "Freelance",
    location: "Remote",
    period: "Apr 2023 — Aug 2024",
    description:
      "Built cross-platform mobile applications using Flutter and Dart, integrated Firebase Firestore for real-time data handling and CRUD operations with modern UI/UX patterns.",
    skills: ["Flutter", "Dart", "Firebase", "Firestore", "Cross-Platform Development"],
  },
  {
    title: "AI Algorithm Engineer",
    company: "Academic Project",
    location: "COMSATS University",
    period: "Apr 2024 — Jul 2025",
    description:
      "Developed an AI-driven puzzle solver utilizing A*, Best-First Search, BFS, and DFS algorithms. Implemented intelligent pathfinding and optimization algorithms for complex problem-solving.",
    skills: ["Python", "AI Algorithms", "A* Search", "Graph Algorithms", "Problem Solving"],
  },
  {
    title: "Intern",
    company: "DevelopersHub Corporation",
    location: "Islamabad, Pakistan (Remote)",
    period: "Aug 2025 — Nov 2025",
    description:
      "Designing and optimizing ML models, preprocessing data, and integrating AI solutions into applications. Working with Python and leading ML frameworks for real-world project delivery.",
    skills: ["Machine Learning", "Data Preprocessing", "EDA", "Python", "AI Integration"],
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-8">
          <AnimatedSection direction="left">
            <h2 className="text-sm font-mono text-primary uppercase tracking-wider">Education & Experience</h2>
          </AnimatedSection>
          <div className="space-y-12">
            {/* Education */}
            <div className="space-y-6">
              <AnimatedSection>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <GraduationCap size={18} className="animate-bounce" />
                  <span className="text-sm font-medium uppercase tracking-wider">Education</span>
                </div>
              </AnimatedSection>
              {education.map((edu, index) => (
                <AnimatedSection key={edu.degree} delay={100 + index * 150}>
                  <div className="relative pl-6 border-l-2 border-border hover:border-primary transition-colors group">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-background border-2 border-primary rounded-full group-hover:scale-125 transition-transform" />
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {edu.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {edu.location}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-primary">{edu.institution}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{edu.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="text-xs bg-accent/10 text-accent px-2 py-1 rounded hover:bg-accent/20 transition-colors"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Experience */}
            <div className="space-y-6">
              <AnimatedSection>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase size={18} className="animate-pulse" />
                  <span className="text-sm font-medium uppercase tracking-wider">Experience</span>
                </div>
              </AnimatedSection>
              {experience.map((exp, index) => (
                <AnimatedSection key={exp.title} delay={100 + index * 150}>
                  <div className="relative pl-6 border-l-2 border-border hover:border-primary transition-colors group">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-background border-2 border-border rounded-full group-hover:border-primary group-hover:scale-125 transition-all" />
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-primary">{exp.company}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
