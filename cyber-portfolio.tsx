"use client"

import { useState, useEffect, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ContactForm } from "@/components/contact-form"
import { ThreeDAvatar } from "@/components/three-d-avatar"
import {
  Menu,
  X,
  Github,
  Linkedin,
  Phone,
  MapPin,
  ExternalLink,
  Shield,
  Lock,
  Eye,
  Star,
  Download,
  ChevronDown,
  Terminal,
  AlertTriangle,
  Bug,
  Network,
  Code,
  Cloud,
} from "lucide-react"
import { Certifications } from "@/components/certifications"
import dynamic from "next/dynamic"

const Preloader = () => {
  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div className="relative w-[400px] h-[400px]">
        {/* Circuit Board Grid */}
        <div className="absolute inset-0 grid grid-cols-4 gap-4">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="relative">
              <div className="absolute inset-0 border border-green-500/30 rounded-sm"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" 
                     style={{ animationDelay: `${i * 0.1}s` }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Circuit Lines */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-green-500/30"></div>
          <div className="absolute top-0 left-1/2 h-full w-0.5 bg-green-500/30"></div>
          <div className="absolute top-1/4 left-0 w-full h-0.5 bg-cyan-500/30"></div>
          <div className="absolute top-0 left-1/4 h-full w-0.5 bg-cyan-500/30"></div>
          <div className="absolute top-3/4 left-0 w-full h-0.5 bg-cyan-500/30"></div>
          <div className="absolute top-0 left-3/4 h-full w-0.5 bg-cyan-500/30"></div>
        </div>

        {/* Animated Circuit Path */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-1 h-1 bg-green-500 animate-circuit-path"></div>
        </div>

        {/* Center Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 border-2 border-green-500 rounded-lg animate-spin-slow"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border-2 border-cyan-500 rounded-lg animate-spin-slow-reverse"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-green-500 font-mono text-lg animate-pulse">SYSTEM SCAN</div>
              <div className="text-cyan-500 font-mono text-sm">ESTABLISHING CONNECTION</div>
              <div className="flex justify-center gap-1">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" 
                       style={{ animationDelay: `${i * 0.2}s` }}></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Corner Decorations */}
        <div className="absolute -top-2 -left-2 w-8 h-8">
          <div className="absolute top-0 left-0 w-4 h-0.5 bg-green-500"></div>
          <div className="absolute top-0 left-0 h-4 w-0.5 bg-green-500"></div>
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8">
          <div className="absolute top-0 right-0 w-4 h-0.5 bg-green-500"></div>
          <div className="absolute top-0 right-0 h-4 w-0.5 bg-green-500"></div>
        </div>
        <div className="absolute -bottom-2 -left-2 w-8 h-8">
          <div className="absolute bottom-0 left-0 w-4 h-0.5 bg-green-500"></div>
          <div className="absolute bottom-0 left-0 h-4 w-0.5 bg-green-500"></div>
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8">
          <div className="absolute bottom-0 right-0 w-4 h-0.5 bg-green-500"></div>
          <div className="absolute bottom-0 right-0 h-4 w-0.5 bg-green-500"></div>
        </div>
      </div>
    </div>
  )
}

const MatrixRain = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-black"></div>
      <div className="absolute inset-0 opacity-20">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-green-500 font-mono text-sm whitespace-nowrap"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `matrix-rain ${Math.random() * 2 + 1}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            {Array.from({ length: 20 }).map(() => String.fromCharCode(Math.random() * 93 + 33)).join('')}
          </div>
        ))}
      </div>
    </div>
  )
}

const PhishingGame = dynamic(() => import("@/app/phishing-game/page"), { ssr: false });

export default function CyberPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const [isTypingInContactForm, setIsTypingInContactForm] = useState(false)
  const [contactGif, setContactGif] = useState("/first.gif")
  const typingTimeout = useRef<NodeJS.Timeout | null>(null)
  const contactSectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata'
      }))
    }
    
    updateTime()
    const timer = setInterval(updateTime, 1000)

    // Simulate loading time
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    function handleDocumentClick(e: MouseEvent) {
      if (contactSectionRef.current && !contactSectionRef.current.contains(e.target as Node)) {
        setContactGif("/first.gif")
      }
    }
    document.addEventListener("mousedown", handleDocumentClick)
    return () => document.removeEventListener("mousedown", handleDocumentClick)
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
        <div className="relative w-[400px] h-[400px]">
          {/* Circuit Board Grid */}
          <div className="absolute inset-0 grid grid-cols-4 gap-4">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="relative">
                <div className="absolute inset-0 border border-green-500/30 rounded-sm"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" 
                       style={{ animationDelay: `${i * 0.1}s` }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Circuit Lines */}
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-green-500/30"></div>
            <div className="absolute top-0 left-1/2 h-full w-0.5 bg-green-500/30"></div>
            <div className="absolute top-1/4 left-0 w-full h-0.5 bg-cyan-500/30"></div>
            <div className="absolute top-0 left-1/4 h-full w-0.5 bg-cyan-500/30"></div>
            <div className="absolute top-3/4 left-0 w-full h-0.5 bg-cyan-500/30"></div>
            <div className="absolute top-0 left-3/4 h-full w-0.5 bg-cyan-500/30"></div>
          </div>

          {/* Animated Circuit Path */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-1 h-1 bg-green-500 animate-circuit-path"></div>
          </div>

          {/* Center Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="relative mb-4">
                <div className="w-24 h-24 border-2 border-green-500 rounded-lg animate-spin-slow"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-2 border-cyan-500 rounded-lg animate-spin-slow-reverse"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-green-500 font-mono text-lg animate-pulse">SYSTEM SCAN</div>
                <div className="text-cyan-500 font-mono text-sm">ESTABLISHING CONNECTION</div>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" 
                         style={{ animationDelay: `${i * 0.2}s` }}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Corner Decorations */}
          <div className="absolute -top-2 -left-2 w-8 h-8">
            <div className="absolute top-0 left-0 w-4 h-0.5 bg-green-500"></div>
            <div className="absolute top-0 left-0 h-4 w-0.5 bg-green-500"></div>
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8">
            <div className="absolute top-0 right-0 w-4 h-0.5 bg-green-500"></div>
            <div className="absolute top-0 right-0 h-4 w-0.5 bg-green-500"></div>
          </div>
          <div className="absolute -bottom-2 -left-2 w-8 h-8">
            <div className="absolute bottom-0 left-0 w-4 h-0.5 bg-green-500"></div>
            <div className="absolute bottom-0 left-0 h-4 w-0.5 bg-green-500"></div>
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8">
            <div className="absolute bottom-0 right-0 w-4 h-0.5 bg-green-500"></div>
            <div className="absolute bottom-0 right-0 h-4 w-0.5 bg-green-500"></div>
          </div>
        </div>
      </div>
    )
  }

  const projects = [
    {
      id: 1,
      title: "Animal Rescue (PawRangers)",
      description:
        "An animal welfare platform designed to help pets find loving homes, built with security. Advanced user account security with strong password policies, email OTP authentication via Bravo, and secure credential storage using Firebase.",
      image: "/PawRangers.png",
      tags: ["JavaScript", "React", "Firebase", "Bravo"],
      liveUrl: "https://paw-rescue-nu.vercel.app/",
      githubUrl: "https://github.com/piyushjain8350/PawRescue",
      category: "Web Development",
    },
    {
      id: 2,
      title: "Password Strength Checker",
      description: "A Password Strength Checker built with Python Flask! Features real-time password analysis with entropy calculation and common password detection. Includes a modern neon-themed UI with interactive strength indicators and secure password suggestions.",
      image: "/Password Strength Checker.png",
      tags: ["Python", "Flask", "HTML", "CSS"],
      liveUrl: "https://password-strength-checker-jmcr.onrender.com/",
      githubUrl: "https://github.com/piyushjain8350/password-strength-checker",
      category: "Web Development",
    },
    {
      id: 3,
      title: "Steganography-tool",
      description: "A simple Python Flask-based Steganography Tool for hiding and extracting secret messages and file inside images. Free and open source. Supports PNG/JPEG with reliable LSB-based encoding and decoding. Clean, minimal UI for quick testing and demos.",
      image: "/Steganography-tool.png",
      tags: ["HTML", "CSS", "Python"],
      liveUrl: "https://steganography-tool-cdds.onrender.com/",
      githubUrl: "https://github.com/piyushjain8350/Steganography-tool/tree/main",
      category: "Cryptography",
    },
    
  ]

  const services = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Penetration Testing",
      description: "Comprehensive security assessments including network, web application, and infrastructure testing.",
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Security Auditing",
      description: "In-depth security audits, compliance assessments, and vulnerability management programs.",
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Incident Response",
      description: "24/7 incident response services, digital forensics, and breach containment strategies.",
    },
    {
      icon: <Network className="w-8 h-8" />,
      title: "Security Architecture",
      description: "Design and implementation of secure network architectures and zero trust frameworks.",
    },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  // Handler to pass to ContactForm
  function handleContactFormEvent(eventType: string) {
    if (eventType === "focus") {
      setContactGif("/second.gif");
    } else if (eventType === "typing") {
      setContactGif("/fourth.gif");
    } else if (eventType === "idle") {
      setContactGif("/second.gif");
    } else if (eventType === "blur") {
      setContactGif("/first.gif");
    }
  }

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      {/* Matrix-like background effect */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-black"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-green-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-green-400 flex items-center gap-2">
              <Terminal className="w-6 h-6" />
              <span className="text-cyan-400">[</span>CyberSec<span className="text-cyan-400">]</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <div className="text-xs text-green-500">
                {currentTime ? `${currentTime} IST` : ""}
              </div>
              <div className="flex space-x-6">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/about
                </button>
                <button
                  onClick={() => scrollToSection("portfolio")}
                  className="text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/projects
                </button>
                <button
                  onClick={() => scrollToSection("phishing-game")}
                  className="text-green-400 hover:text-cyan-400 transition-colors text-sm flex items-center"
                >
                  ~/game
                </button>
                <button
                  onClick={() => scrollToSection("certifications")}
                  className="text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/certifications
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/services
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/contact
                </button>
              </div>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-green-400 hover:text-cyan-400">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-green-500/30">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-left text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/about
                </button>
                <button
                  onClick={() => scrollToSection("portfolio")}
                  className="text-left text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/projects
                </button>
                <button
                  onClick={() => scrollToSection("phishing-game")}
                  className="text-left text-green-400 hover:text-cyan-400 transition-colors text-sm flex items-center"
                >
                  ~/game
                </button>
                <button
                  onClick={() => scrollToSection("certifications")}
                  className="text-left text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/certifications
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-left text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/services
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-left text-green-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  ~/contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <div>
              <div className="text-sm text-cyan-400 mb-4 font-mono">
                <span className="text-green-400">root@security:~$</span> whoami
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                <span className="text-green-400">Piyush</span>
                <span className="text-cyan-400">.exe</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl text-cyan-400 mb-6">Cybersecurity Specialist & Enthusiast</h2>
              <div className="bg-gray-900 border border-green-500/30 rounded-lg p-4 mb-8 font-mono text-sm">
                <div className="text-green-400 mb-2">
                  <span className="text-cyan-400">$</span> cat profile.txt
                </div>
                <div className="text-green-300 leading-relaxed space-y-2">
                  <p>• Aspiring cybersecurity specialist with hands-on experience in penetration testing, vulnerability assessment, and ethical hacking.</p>

                  <p>• Currently pursuing academic training with a strong passion for offensive security, network defense, and threat analysis.</p>

                  <p>• Skilled in Linux systems, Wireshark, Nmap, Burp Suite, and basic reverse engineering. Constantly learning and applying security concepts in real-world scenarios through labs, CTFs, and personal projects.</p>

                  <p>• Enthusiastic about bug bounty hunting, malware analysis, and building secure applications.</p>

                  <p>• Open to internships, collaborations, and research opportunities in cybersecurity and ethical hacking domains.</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  onClick={() => scrollToSection("portfolio")}
                  className="bg-green-600 hover:bg-green-700 text-black px-8 py-3 text-lg font-mono border border-green-400"
                >
                  <Terminal className="mr-2 w-5 h-5" />
                  ./view_projects.sh
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="bg-green-600 hover:bg-green-700 text-black px-8 py-3 text-lg font-mono border border-green-400"
                >
                  <a href="/cv.pdf" download="Piyush_Jain_CV.pdf">
                    <Download className="mr-2 w-5 h-5" />
                    download_cv.pdf
                  </a>
                </Button>
              </div>
              <div className="flex gap-6">
                <a 
                  href="https://github.com/piyushjain8350/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-green-400 hover:text-cyan-400 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/piyushjain8350/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-green-400 hover:text-cyan-400 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-green-400 shadow-2xl bg-gradient-to-br from-green-600 to-cyan-600">
                  <img 
                    src="/Profile picture.jpg" 
                    alt="Piyush Jain" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-red-600 rounded-full flex items-center justify-center border-2 border-red-400">
                  <Bug className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-yellow-400">
                  <AlertTriangle className="w-8 h-8 text-black" />
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-16">
            <ChevronDown className="w-8 h-8 text-green-400 mx-auto animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-400 mb-4 font-mono">
              <span className="text-cyan-400">[</span>About Me<span className="text-cyan-400">]</span>
            </h2>
            <div className="bg-gray-900 border border-green-500/30 rounded-lg p-6 mb-8 font-mono text-lg text-green-300 italic">
              "Cybersecurity is not a skill. It's a mindset."
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Who Am I */}
              <div className="bg-gray-900/50 border border-green-500/30 rounded-lg p-6 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4 font-mono flex items-center gap-2">
                  🔍 Who Am I?
                </h3>
                <div className="space-y-3 text-green-300 font-mono text-sm leading-relaxed">
                  <p className="flex items-start gap-3">
                    <span className="text-cyan-400">•</span>
                    <span>Cybersecurity enthusiast passionate about breaking things to make them stronger.</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-cyan-400">•</span>
                    <span>Focused on offensive and defensive security, bug bounty hunting, and real-world ethical hacking.</span>
                </p>
              </div>
            </div>

              {/* What I Do */}
              <div className="bg-gray-900/50 border border-green-500/30 rounded-lg p-6 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4 font-mono flex items-center gap-2">
                  💡 What I Do
                </h3>
                <div className="space-y-3 text-green-300 font-mono text-sm leading-relaxed">
                  <div className="flex items-start gap-3">
                    <span className="text-red-400">🔓</span>
                    <span>Hunt down vulnerabilities across web apps and networks</span>
                    </div>
                  <div className="flex items-start gap-3">
                    <span className="text-yellow-400">🧠</span>
                    <span>Analyze threat intelligence and simulate real-world attacks</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-cyan-400">🔧</span>
                    <span>Build tools/scripts to automate recon and exploitation</span>
                    </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-400">📚</span>
                    <span>Share knowledge via writeups, open-source, and mentoring</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Security Toolkit */}
            <div className="bg-gray-900/50 border border-green-500/30 rounded-lg p-6 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300">
              <h3 className="text-2xl font-bold text-cyan-400 mb-6 font-mono flex items-center gap-2">
                🧰 Security Toolkit
              </h3>
              
              {/* Table Header */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <h4 className="font-bold text-red-400 font-mono text-lg border-b border-red-500/30 pb-2">
                    Offensive Tools
                  </h4>
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-blue-400 font-mono text-lg border-b border-blue-500/30 pb-2">
                    Defensive Tools
                  </h4>
                </div>
              </div>

              {/* Tools Grid */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 items-center hover:bg-gray-800/50 p-2 rounded transition-colors duration-200">
                  <div className="text-green-300 font-mono text-sm">Metasploit</div>
                  <div className="text-green-300 font-mono text-sm">Splunk</div>
                </div>
                <div className="grid grid-cols-2 gap-4 items-center hover:bg-gray-800/50 p-2 rounded transition-colors duration-200">
                  <div className="text-green-300 font-mono text-sm">Burp Suite</div>
                  <div className="text-green-300 font-mono text-sm">Wireshark</div>
                  </div>
                <div className="grid grid-cols-2 gap-4 items-center hover:bg-gray-800/50 p-2 rounded transition-colors duration-200">
                  <div className="text-green-300 font-mono text-sm">Nmap</div>
                  <div className="text-green-300 font-mono text-sm">YARA</div>
                  </div>
                <div className="grid grid-cols-2 gap-4 items-center hover:bg-gray-800/50 p-2 rounded transition-colors duration-200">
                  <div className="text-green-300 font-mono text-sm">Cobalt Strike</div>
                  <div className="text-green-300 font-mono text-sm">Snort</div>
                  </div>
                <div className="grid grid-cols-2 gap-4 items-center hover:bg-gray-800/50 p-2 rounded transition-colors duration-200">
                  <div className="text-green-300 font-mono text-sm">SQLMap</div>
                  <div className="text-green-300 font-mono text-sm">Suricata</div>
                  </div>
                <div className="grid grid-cols-2 gap-4 items-center hover:bg-gray-800/50 p-2 rounded transition-colors duration-200">
                  <div className="text-green-300 font-mono text-sm">Amass (Recon)</div>
                  <div className="text-green-300 font-mono text-sm">OSSEC (Host IDS)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-400 mb-4 font-mono">
              <span className="text-cyan-400">[</span>Security Projects<span className="text-cyan-400">]</span>
            </h2>
            <p className="text-xl text-green-300 max-w-3xl mx-auto font-mono">
              Tools and research that strengthen digital defenses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="group hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 overflow-hidden bg-gray-900/50 border-green-500/30"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-75"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge
                      className={`font-mono text-xs ${
                        project.category === "Red Team"
                          ? "bg-red-900/80 text-red-300"
                          : project.category === "Blue Team"
                            ? "bg-blue-900/80 text-blue-300"
                            : project.category === "Cryptography"
                              ? "bg-purple-900/80 text-purple-300"
                              : "bg-green-900/80 text-green-300"
                      }`}
                    >
                      {project.category}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-green-600 hover:bg-green-700 text-black font-mono"
                      asChild
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-cyan-600 hover:bg-cyan-700 text-black font-mono"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-green-400 font-mono">{project.title}</CardTitle>
                  <CardDescription className="text-green-300 font-mono text-sm">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-cyan-500/50 text-cyan-400 font-mono text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Phishing Awareness Game Section */}
      <section id="phishing-game" className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-400 mb-4 font-mono">
              <span className="text-cyan-400">[</span>Phishing Awareness Game<span className="text-cyan-400">]</span>
            </h2>
            <p className="text-xl text-green-300 max-w-3xl mx-auto font-mono">
              Can you spot all the phishing clues? Test your skills below!
            </p>
          </div>
          <PhishingGame />
        </div>
      </section>

      {/* Certifications Section */}
      <Certifications />

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-400 mb-4 font-mono">
              <span className="text-cyan-400">[</span>Security Services<span className="text-cyan-400">]</span>
            </h2>
            <p className="text-xl text-green-300 max-w-3xl mx-auto font-mono">
              Comprehensive cybersecurity solutions for modern threats
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg hover:shadow-green-500/20 transition-shadow duration-300 bg-gray-900/50 border-green-500/30"
              >
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-green-900/50 rounded-full flex items-center justify-center text-green-400 mb-4 border border-green-500/30">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl text-green-400 font-mono">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-300 font-mono text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900/50">
        <div ref={contactSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-400 mb-4 font-mono">
              <span className="text-cyan-400">[</span>Contact<span className="text-cyan-400">]</span>
            </h2>
            <p className="text-xl text-green-300 max-w-3xl mx-auto font-mono">
              Send me an encrypted message
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-8">
            <div className="flex-1 md:w-1/2 flex justify-center">
              <img
                src={contactGif}
                alt="Thinking animation"
                className="w-64 h-64 md:w-80 md:h-80 object-contain rounded-xl shadow-neon-green bg-gray-800/50 border border-green-700"
              />
            </div>
            <div className="flex-1 md:w-1/2">
              <ContactForm onContactGifEvent={handleContactFormEvent} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-green-500/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl font-bold mb-4 text-green-400 font-mono flex items-center justify-center gap-2">
              <Terminal className="w-6 h-6" />
              <span className="text-cyan-400">[</span>CyberSec<span className="text-cyan-400">]</span>
            </div>
            <p className="text-green-300 mb-6 font-mono text-sm">Securing the digital realm, one byte at a time</p>
            <div className="flex justify-center gap-6 mb-8">
              <a href="https://github.com/piyushjain8350/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-400 hover:text-cyan-400 transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/piyushjain8350/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-green-400 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            <div className="border-t border-green-500/30 pt-8">
              <p className="text-green-400 font-mono text-sm">
                © 2025 Piyush CyberSec. All rights reserved. |<span className="text-cyan-400"> Encrypted & Secured</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
