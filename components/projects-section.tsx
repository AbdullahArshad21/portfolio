"use client"

import {
  ArrowUpRight,
  Leaf,
  Github,
  Heart,
  Activity,
  TrendingUp,
  FlaskConical,
  Building2,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { AnimatedSection } from "./animated-section"

import { projects } from "@/lib/projects"

export function ProjectsSection() {
  const featuredProject = projects.find((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection direction="up">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-primary uppercase tracking-wider">Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A collection of projects showcasing my expertise in machine learning, artificial intelligence, and
              full-stack development.
            </p>
          </div>
        </AnimatedSection>

        {featuredProject && (
          <AnimatedSection delay={100}>
            <div className="relative group mb-16">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              <div className="relative bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-500">
                <div className="grid lg:grid-cols-2">
                  {/* Project Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                    <Image
                      src={featuredProject.image || "/placeholder.svg"}
                      alt={featuredProject.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent lg:bg-gradient-to-r" />
                    {/* Floating badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-accent/90 text-accent-foreground text-xs font-mono rounded-full flex items-center gap-2">
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      Final Year Project
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 lg:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary/10 rounded-xl">
                          <featuredProject.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-foreground">{featuredProject.title}</h3>
                          <span className="text-xs font-mono text-accent uppercase tracking-wider">
                            AI-Powered Agriculture
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="text-sm font-semibold text-primary mb-1">The Problem</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {featuredProject.problemStatement}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-accent mb-1">The Solution</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{featuredProject.solution}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Key Features</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {featuredProject.highlights?.slice(0, 4).map((highlight, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm text-muted-foreground group/item">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-1.5 group-hover/item:scale-150 transition-transform" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full hover:bg-primary/20 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <Link
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 text-sm font-medium"
                      >
                        <Github size={16} />
                        View on GitHub
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}

        <AnimatedSection delay={200}>
          <div className="space-y-8 mt-24">
            <h3 className="text-2xl font-bold text-foreground flex items-center gap-4">
              More Projects
              <div className="h-px bg-border flex-1" />
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <AnimatedSection key={project.title} delay={300 + index * 100} direction="up">
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    <div className="relative h-full bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                      {/* Project Image */}
                      <div className="relative h-40 overflow-hidden">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                        <div className="absolute top-3 right-3 p-2 bg-card/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowUpRight size={16} className="text-primary" />
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <div className="p-2 bg-card/80 backdrop-blur-sm rounded-lg">
                            <project.icon className="w-5 h-5 text-primary" />
                          </div>
                        </div>
                      </div>

                      {/* Project Content */}
                      <div className="p-4">
                        <span className="text-xs font-mono text-accent uppercase tracking-wider">
                          {project.subtitle}
                        </span>
                        <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded-md"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.tech.length > 3 && (
                            <span className="text-xs font-mono text-primary">+{project.tech.length - 3}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={600}>
          <div className="flex justify-center mt-12">
            <Link
              href="https://github.com/AbdullahArshad21?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg hover:border-primary/50 hover:text-primary transition-all duration-300 text-muted-foreground font-medium group"
            >
              <Github size={18} />
              View All Repositories
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
