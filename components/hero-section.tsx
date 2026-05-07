"use client"

import { ArrowDown, Github, Linkedin, Mail, Code2, Zap, Download } from "lucide-react"
import Link from "next/link"
import { useReducer, useEffect, useState } from "react"
import Image from "next/image"

const roles = ["Computer Vision Engineer", "Data Scientist", "Mobile Developer", "AI Engineer"]

const terminalCommands = [
  { prompt: "~", command: "ls models/", output: "FarmGuardian.h5  Pneumonia_CNN.h5  Insurance_RF.pkl" },
  { prompt: "~", command: "python predict.py --model FarmGuardian.h5", output: "Evaluating... Accuracy: 93%. Target: Crop Disease" },
  { prompt: "~", command: "cat current_focus.txt", output: "Building Agentic AI systems with LangChain" },
]

type TerminalState = {
  lines: { type: "command" | "output"; text: string; prompt?: string }[];
  currentCommandIndex: number;
  currentTypingText: string;
  isTypingCommand: boolean;
};

type TerminalAction = 
  | { type: "TYPE_CHAR"; char: string }
  | { type: "FINISH_COMMAND"; command: string; output: string; prompt: string }
  | { type: "RESET" };

const terminalReducer = (state: TerminalState, action: TerminalAction): TerminalState => {
  switch (action.type) {
    case "TYPE_CHAR":
      return { ...state, currentTypingText: state.currentTypingText + action.char };
    case "FINISH_COMMAND":
      return {
        ...state,
        lines: [
          ...state.lines,
          { type: "command", text: action.command, prompt: action.prompt },
          { type: "output", text: action.output },
        ],
        currentTypingText: "",
        isTypingCommand: true,
        currentCommandIndex: state.currentCommandIndex + 1,
      };
    case "RESET":
      return { lines: [], currentCommandIndex: 0, currentTypingText: "", isTypingCommand: true };
    default:
      return state;
  }
};

export function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  const [terminalState, dispatchTerminal] = useReducer(terminalReducer, {
    lines: [],
    currentCommandIndex: 0,
    currentTypingText: "",
    isTypingCommand: true,
  });

  // Role typing animation
  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    const typingSpeed = isDeleting ? 50 : 100
    const pauseTime = 2000

    if (!isDeleting && displayText === currentRole) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseTime)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1))
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRoleIndex])

  // Terminal animation
  useEffect(() => {
    if (terminalState.currentCommandIndex >= terminalCommands.length) {
      const timeout = setTimeout(() => dispatchTerminal({ type: "RESET" }), 5000)
      return () => clearTimeout(timeout)
    }

    const currentCmd = terminalCommands[terminalState.currentCommandIndex]

    if (terminalState.isTypingCommand) {
      if (terminalState.currentTypingText.length < currentCmd.command.length) {
        const timeout = setTimeout(() => {
          dispatchTerminal({ type: "TYPE_CHAR", char: currentCmd.command[terminalState.currentTypingText.length] })
        }, 80)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => {
          dispatchTerminal({ 
            type: "FINISH_COMMAND", 
            command: currentCmd.command, 
            output: currentCmd.output, 
            prompt: currentCmd.prompt 
          })
        }, 500)
        return () => clearTimeout(timeout)
      }
    }
  }, [terminalState.currentCommandIndex, terminalState.currentTypingText, terminalState.isTypingCommand])

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((prev) => !prev), 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/30">
      <div className="max-w-7xl w-full relative z-10">
        <div className="grid lg:grid-cols-[300px_1fr] gap-12 items-start">
          {/* Left sidebar - Navigation and intro */}
          <div className="space-y-8 lg:sticky lg:top-32">
            <div className="space-y-4">
              <p className="text-sm font-mono text-primary uppercase tracking-widest">Abdullah Arshad</p>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {displayText}
                </span>
                <span className="text-primary">|</span>
              </h1>
            </div>

            <div className="hidden lg:flex gap-3">
              <Link
                href="https://github.com/AbdullahArshad21"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-card border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={18} />
              </Link>
              <Link
                href="https://www.linkedin.com/in/abdullah-arshad-464178377"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-card border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </Link>
              <Link
                href="mailto:abdullaharshadd5432@gmail.com"
                className="p-2.5 bg-card border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={18} />
              </Link>
              <a
                href="/Abdullah_Arshad_CV.pdf.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-primary/10 border border-primary/20 rounded-lg text-primary hover:bg-primary/20 transition-all duration-300 flex items-center gap-2 font-medium"
                aria-label="Download CV"
                download="Abdullah_Arshad_CV.pdf"
              >
                <Download size={18} />
                <span className="text-sm">Download CV</span>
              </a>
            </div>
          </div>

          {/* Right side - Main content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-xs font-mono text-primary">Open to opportunities</span>
              </div>

              <div className="space-y-3">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Final-year CS student at COMSATS building production ML models and cross-platform mobile apps.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Exploring agentic AI systems with LangChain; currently applying autonomous decision-making patterns to FarmGuardian&apos;s recommendation engine.
                </p>
              </div>
            </div>

            {/* Featured projects preview */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <Link href="#projects" className="p-4 bg-card/50 border border-border rounded-lg hover:border-primary/30 transition-colors group cursor-pointer block">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">FarmGuardian</h3>
                  <Code2 size={16} className="text-primary opacity-50" />
                </div>
                <p className="text-sm text-muted-foreground">AI crop disease detection</p>
              </Link>
              <Link href="#projects" className="p-4 bg-card/50 border border-border rounded-lg hover:border-primary/30 transition-colors group cursor-pointer block">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">ML Models</h3>
                  <Zap size={16} className="text-accent opacity-50" />
                </div>
                <p className="text-sm text-muted-foreground">Predictive analytics projects</p>
              </Link>
            </div>

            {/* CTA */}
            <div className="flex gap-3 pt-2 lg:hidden">
              <Link
                href="https://github.com/AbdullahArshad21"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-3 bg-card border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 text-center"
                aria-label="GitHub"
              >
                <Github size={18} className="mx-auto" />
              </Link>
              <Link
                href="#contact"
                className="flex-1 px-4 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all duration-300 text-center"
              >
                Contact
              </Link>
              <a
                href="/Abdullah_Arshad_CV.pdf.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-primary/10 border border-primary/20 rounded-lg text-primary hover:bg-primary/20 transition-all duration-300 flex items-center justify-center"
                aria-label="Download CV"
                download="Abdullah_Arshad_CV.pdf"
              >
                <Download size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Terminal section acting as background accent */}
        <div className="relative mt-16 hidden lg:block">
          <div className="absolute -inset-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl blur-3xl" />
          <div className="relative bg-[#0d1117] border border-border/50 rounded-2xl overflow-hidden font-mono text-sm shadow-2xl">
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto text-xs text-muted-foreground">bash - AI_Pipeline</div>
            </div>
            
            {/* Terminal Content */}
            <div className="p-6 h-[200px] overflow-hidden flex flex-col justify-end">
              <div className="space-y-4">
                {terminalState.lines.map((line, i) => (
                  <div key={i} className={`${line.type === "command" ? "text-primary/90" : "text-muted-foreground/80"} flex gap-3`}>
                    {line.type === "command" && <span className="text-accent select-none">{line.prompt}</span>}
                    <span>{line.text}</span>
                  </div>
                ))}
                
                {terminalState.isTypingCommand && (
                  <div className="flex gap-3 text-primary/90">
                    <span className="text-accent select-none">{terminalCommands[terminalState.currentCommandIndex]?.prompt}</span>
                    <span>
                      {terminalState.currentTypingText}
                      <span className={`${showCursor ? "opacity-100" : "opacity-0"} transition-opacity bg-primary/80 w-2 h-4 inline-block align-middle ml-1`} />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-20 lg:justify-center">
          <Link
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <span className="font-mono text-xs">Scroll to explore</span>
            <div className="p-2 border border-border rounded-full group-hover:border-primary/50 transition-colors">
              <ArrowDown size={16} className="animate-bounce" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
