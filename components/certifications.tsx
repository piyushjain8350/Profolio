"use client"

import { Shield, Code, Cloud, Download, Github } from 'lucide-react'

interface Certification {
  title: string
  description: string
  icon: React.ReactNode
  year: string
  category: string
  downloadUrl: string
}

const certifications: Certification[] = [
  {
    title: "Google Professional Cybersecurity Certificate",
    description: "Credential from Google covering core cybersecurity concepts and hands-on labs.",
    icon: <Shield className="w-6 h-6 text-cyan-400" />,
    year: "JAN 2025 - JUNE 2025",
    category: "Cybersecurity",
    downloadUrl: "/certification/Google Professional Cybersecurity Certificate.pdf"
  },
  {
    title: "Yhills Cybersecurity Training",
    description: "Comprehensive training in cybersecurity fundamentals and best practices.",
    icon: <Code className="w-6 h-6 text-green-400" />,
    year: "DEC 2024 - JAN 2025",
    category: "Cybersecurity",
    downloadUrl: "/certification/Yhills Cybersecurity Training.pdf"
  },
  {
    title: "Data Analysis with Python",
    description: "Certification in data analysis techniques using Python and related libraries.",
    icon: <Cloud className="w-6 h-6 text-yellow-400" />,
    year: "MARCH 2025",
    category: "Data Analysis",
    downloadUrl: "/certification/Data Analysis with Python.pdf"
  },
  {
    title: "CodeAlpha Internship",
    description: "Internship experience focused on coding, security, and real-world projects.",
    icon: <span className="text-purple-400 text-2xl">🧑‍💻</span>,
    year: "FEB 2025 - MAY 2025",
    category: "Internship",
    downloadUrl: "/certification/CodeAlpha Internship.pdf"
  },
  {
    title: "Future Intern Internship",
    description: "Hands-on internship with exposure to future technologies and security.",
    icon: <span className="text-pink-400 text-2xl">🚀</span>,
    year: "JUNE 2025 - JULY 2025",
    category: "Internship",
    downloadUrl: "/certification/Future Intern Internship.pdf"
  },
  {
    title: "Mastercard Job Simulation",
    description: "Simulated job experience with Mastercard in cybersecurity and analysis.",
    icon: <span className="text-red-400 text-2xl">💳</span>,
    year: "FEBRUARY 2025",
    category: "Simulation",
    downloadUrl: "/certification/Mastercard Job Simulation.pdf"
  },
  {
    title: "Deloitte Job Simulation",
    description: "Job simulation with Deloitte focusing on consulting and security challenges.",
    icon: <span className="text-blue-400 text-2xl">🏢</span>,
    year: "JUNE 2025",
    category: "Simulation",
    downloadUrl: "/certification/Deloitte Job Simulation.pdf"
  },
  {
    title: "Tata Job Simulation",
    description: "Simulated work experience with Tata in technology and security domains.",
    icon: <span className="text-green-400 text-2xl">🏭</span>,
    year: "FEBRUARY 2025",
    category: "Simulation",
    downloadUrl: "/certification/Tata Job Simulation.pdf"
  },
  {
    title: "CommonWealth Bank Job Simulation",
    description: "Job simulation experience with CommonWealth Bank focusing on financial cybersecurity and analysis.",
    icon: <span className="text-yellow-300 text-2xl">🏦</span>,
    year: "APRIL 2025",
    category: "Simulation",
    downloadUrl: "/certification/CommonWealth Bank Job Simulation.pdf"
  }
]

export function Certifications() {
  return (
    <section id="certifications" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-green-400 mb-4">Certifications</h2>
          <p className="text-cyan-400">Professional credentials and achievements</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className="bg-gray-900/70 border-2 border-green-500/30 rounded-xl p-6 shadow-lg transition-all duration-300 hover:border-cyan-400 hover:shadow-neon-cyan group flex flex-col justify-between min-h-[260px]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-green-400 font-mono">{cert.title}</h3>
                {cert.icon}
              </div>
              <p className="text-green-200 mb-4 font-mono text-sm">{cert.description}</p>
              <div className="flex justify-between items-center mt-auto">
                <a 
                  href={cert.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg font-mono text-sm bg-cyan-900/60 border border-cyan-400 text-cyan-300 hover:bg-cyan-800 hover:text-black hover:shadow-neon-cyan transition-all duration-200 group-hover:shadow-neon-cyan"
                >
                  Download
                </a>
                <span className="text-xs text-cyan-400 font-mono">{cert.year}</span>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Repository Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/piyushjain8350/Certifications"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-900/50 border border-green-500/30 text-green-400 px-6 py-3 rounded-lg hover:border-green-500 hover:text-cyan-400 transition-colors"
          >
            <Github className="w-5 h-5" />
            View All Certifications on GitHub
          </a>
        </div>
      </div>
    </section>
  )
} 