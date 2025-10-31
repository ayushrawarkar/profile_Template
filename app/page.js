"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FiList,
  FiLayers,
  FiCopy,
  FiBookOpen,
  FiAward,
  FiUsers,
  FiCpu,
  FiPenTool,
  FiZap,
  FiBook,
  FiBriefcase,
  FiGlobe,
  FiExternalLink,
  FiCalendar,
  FiUser,
  FiMail,
  FiLinkedin,
  FiTwitter,
  FiGithub,
} from "react-icons/fi"
import Image from "next/image"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

// Mock data for demonstration
const mockData = {
  name: "Dr. Sakshi ",
  title: "Professor of Computer Science & AI Research Director",
  bio: "Leading researcher in machine learning and artificial intelligence with focus on ethical AI systems and neural network optimization. Published over 100 papers in top-tier conferences.",
  sections: {
    overview: [{
      currentPosition: "Professor of Computer Science, Stanford University",
      education: "Ph.D. Computer Science, MIT (2010)",
      experience: "15+ years in academia and industry",
    }],
    technicalSkills: [
      { category: "Machine Learning", skills: ["Deep Learning", "Neural Networks", "Computer Vision", "NLP"] },
      { category: "Programming", skills: ["Python", "TensorFlow", "PyTorch", "C++", "CUDA"] },
      { category: "Research", skills: ["Statistical Analysis", "Data Mining", "Algorithm Design"] }
    ],
    research: [
      {
        title: "Ethical Constraints in Large Language Models: A Framework for Responsible AI Development",
        journal: "Nature Machine Intelligence",
        authors: "S. Chen, M. Johnson, K. Liu, R. Patel",
        abstract: "This paper presents a comprehensive framework for incorporating ethical constraints directly into the training process of large language models, ensuring responsible AI behavior from the ground up.",
        keywords: ["AI Ethics", "Large Language Models", "Responsible AI"],
        publishDate: "2024-03-15",
        url: "#"
      },
      {
        title: "Quantum-Enhanced Neural Networks for Climate Modeling",
        journal: "Science Advances",
        authors: "S. Chen, A. Martinez, J. Kim",
        abstract: "We demonstrate how quantum computing principles can enhance neural network architectures for more accurate climate prediction models.",
        keywords: ["Quantum Computing", "Climate Science", "Neural Networks"],
        publishDate: "2023-11-20",
        url: "#"
      }
    ],
    teaching: [
      { title: "Introduction to Machine Learning", institution: "Stanford University", year: "2020-Present", description: "Undergraduate course covering fundamental ML concepts" },
      { title: "Advanced Deep Learning", institution: "Stanford University", year: "2019-Present", description: "Graduate-level course on cutting-edge deep learning techniques" }
    ],
    journals: [
      {
        title: "AI-Driven Healthcare: Transforming Medical Diagnosis",
        journal: "IEEE Transactions on Medical Imaging",
        authors: "S. Chen, D. Wang, L. Rodriguez",
        abstract: "Comprehensive study on implementing AI systems in healthcare diagnostics with emphasis on accuracy and ethical considerations.",
        keywords: ["Healthcare AI", "Medical Imaging", "Diagnostics"],
        publishDate: "2024-01-10",
        url: "#"
      }
    ],
    certifications: [
      { title: "AWS Machine Learning Specialty", institution: "Amazon Web Services", year: "2023", description: "Advanced certification in cloud-based ML solutions" },
      { title: "Google Cloud Professional ML Engineer", institution: "Google Cloud", year: "2022", description: "Professional-level ML engineering certification" }
    ]
  }
}

const sectionIcons = {
  overview: FiList,
  interests: FiLayers,
  technicalSkills: FiCopy,
  teaching: FiBookOpen,
  certifications: FiAward,
  invitedTalks: FiUsers,
  research: FiCpu,
  journals: FiPenTool,
  conferences: FiZap,
  books: FiBook,
  patents: FiBriefcase,
  industryInteraction: FiGlobe,
}

export default function TemplateAcademic({ data = mockData }) {
  const [activeSection, setActiveSection] = useState("overview")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const renderContent = (sectionKey, items) => {
    if (sectionKey === "about") {
      return (  
        <div className="animate-slide-up">
          <Card className="backdrop-blur-xl bg-white/30 border border-amber-200/50 shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row gap-10 items-center">
                <div className="relative w-36 h-36 lg:w-48 lg:h-48">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 via-pink-500 to-purple-500 flex items-center justify-center text-white text-4xl font-extrabold shadow-xl">
                    {data.name.charAt(0)}
                  </div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-transparent animate-pulse"></div>
                </div>
                <div className="flex-1 space-y-6 text-center lg:text-left">
                  <h2 className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-purple-600">
                    {data.name}
                  </h2>
                  <p className="text-xl text-pink-500 font-medium">{data.title}</p>
                  <p className="text-gray-700 max-w-3xl leading-relaxed">{data.bio}</p>
                  <div className="flex gap-4 justify-center lg:justify-start">
                    {[
                      { icon: FiMail, color: "bg-pink-500/10 text-pink-500 border-pink-500/20", href: "#" },
                      { icon: FiLinkedin, color: "bg-amber-500/10 text-amber-500 border-amber-500/20", href: "#" },
                      { icon: FiTwitter, color: "bg-purple-500/10 text-purple-500 border-purple-500/20", href: "#" },
                      { icon: FiGithub, color: "bg-gray-500/10 text-gray-500 border-gray-500/20", href: "#" },
                    ].map(({ icon: Icon, color, href }, i) => (
                      <Button
                        key={i}
                        variant="outline"
                        className={`p-3 rounded-full ${color} hover:scale-110 transition-all duration-300 backdrop-blur-sm`}
                        asChild
                      >
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          <Icon className="w-5 h-5" />
                        </a>
                      </Button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                    {[
                      { label: "Publications", value: "120+" },
                      { label: "Citations", value: "2.5K+" },
                      { label: "H-Index", value: "32" },
                      { label: "Projects", value: "45+" },
                    ].map((stat, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white/30 backdrop-blur-md border border-amber-200/50 text-center hover:scale-105 transition-all duration-300">
                        <div className="text-2xl font-bold text-amber-600">{stat.value}</div>
                        <div className="text-sm text-gray-700">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }

    if (!items || items.length === 0) {
      return (
        <Card className="backdrop-blur-xl bg-white/30 border border-gray-200/50 rounded-2xl shadow-lg animate-slide-up">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-100/50 to-gray-200/50 flex items-center justify-center">
              <FiLayers className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-700 text-lg font-medium">
              No {sectionKey.replace(/([A-Z])/g, " $1").toLowerCase()} added yet.
            </p>
            <p className="text-gray-600 text-sm mt-2">Content will appear here when available</p>
          </CardContent>
        </Card>
      )
    }

    switch (sectionKey) {
      case "technicalSkills":
        return (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
            {items.map((skill, i) => (
              <Card 
                key={i} 
                className="group backdrop-blur-xl bg-white/30 border border-amber-200/50 shadow-lg rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-500"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-pink-500 flex items-center justify-center shadow-md">
                      <FiCpu className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-amber-700">{skill.category}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.skills?.map((s, idx) => (
                      <Badge 
                        key={idx} 
                        className="px-3 py-1 bg-amber-100/50 text-amber-700 border-amber-200/50 hover:bg-amber-200/70 hover:scale-110 transition-all duration-300 backdrop-blur-sm"
                      >
                        {s}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )

      case "research":
        return (
          <div className="space-y-6 animate-slide-up">
            {items.map((item, index) => (
              <Card 
                key={index} 
                className="group backdrop-blur-xl bg-white/30 border border-purple-200/50 shadow-lg rounded-2xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-500 group-hover:w-2 transition-all duration-300"></div>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-purple-700 group-hover:text-purple-600 transition-colors">
                      {item.title}
                    </h4>
                    {item.journal && (
                      <p className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                        {item.journal}
                      </p>
                    )}
                    {item.authors && (
                      <p className="text-gray-700">
                        <span className="font-semibold text-gray-800">Authors:</span> {item.authors}
                      </p>
                    )}
                  </div>
                  {item.abstract && (
                    <div className="p-4 rounded-lg bg-white/30 backdrop-blur-md border border-purple-200/50">
                      <p className="text-gray-700 italic leading-relaxed">{item.abstract}</p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {item.keywords?.map((kw, idx) => (
                      <Badge 
                        key={idx} 
                        className="px-3 py-1 bg-purple-100/50 text-purple-700 border-purple-200/50 hover:bg-purple-200/70 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
                      >
                        {kw}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-purple-200/50">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FiCalendar className="w-4 h-4" />
                      <span className="font-medium">
                        {item.publishDate && new Date(item.publishDate).getFullYear()}
                      </span>
                    </div>
                    {item.url && (
                      <Button 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
                        asChild
                      >
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          <FiExternalLink className="w-4 h-4 mr-2" /> 
                          View Publication
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )

      case "journals":
        return (
          <div className="space-y-6 animate-slide-up">
            {items.map((item, index) => (
              <Card 
                key={index} 
                className="group backdrop-blur-xl bg-white/30 border border-pink-200/50 shadow-lg rounded-2xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-pink-400 to-amber-500 group-hover:w-2 transition-all duration-300"></div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-400 to-amber-500 flex items-center justify-center shadow-md">
                      <FiPenTool className="w-5 h-5 text-white" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h4 className="text-xl font-bold text-pink-700 group-hover:text-pink-600 transition-colors">
                        {item.title}
                      </h4>
                      {item.journal && (
                        <p className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-600">
                          {item.journal}
                        </p>
                      )}
                      {item.authors && (
                        <p className="text-gray-700">
                          <span className="font-semibold text-gray-800">Authors:</span> {item.authors}
                        </p>
                      )}
                    </div>
                  </div>
                  {item.abstract && (
                    <div className="p-4 rounded-lg bg-white/30 backdrop-blur-md border border-pink-200/50">
                      <p className="text-gray-700 italic leading-relaxed">{item.abstract}</p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {item.keywords?.map((kw, idx) => (
                      <Badge 
                        key={idx} 
                        className="px-3 py-1 bg-pink-100/50 text-pink-700 border-pink-200/50 hover:bg-pink-200/70 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
                      >
                        {kw}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-pink-200/50">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FiCalendar className="w-4 h-4" />
                      <span className="font-medium">
                        {item.publishDate && new Date(item.publishDate).getFullYear()}
                      </span>
                    </div>
                    {item.url && (
                      <Button 
                        className="bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-full hover:from-pink-600 hover:to-amber-600 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
                        asChild
                      >
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          <FiExternalLink className="w-4 h-4 mr-2" /> 
                          Read Article
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )

      case "teaching":
        return (
          <div className="grid md:grid-cols-2 gap-6 animate-slide-up">
            {items.map((item, index) => (
              <Card 
                key={index} 
                className="group backdrop-blur-xl bg-white/30 border border-amber-200/50 shadow-lg rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-500"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-pink-500 group-hover:h-2 transition-all duration-300"></div>
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-pink-500 flex items-center justify-center shadow-sm">
                      <FiBookOpen className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-amber-700 group-hover:text-amber-600 transition-colors">
                        {item.title || item.name}
                      </h4>
                      {item.institution && (
                        <p className="text-base font-semibold text-amber-600 mt-1">{item.institution}</p>
                      )}
                    </div>
                  </div>
                  {item.description && (
                    <p className="text-gray-700 leading-relaxed text-sm">{item.description}</p>
                  )}
                  {item.year && (
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                      <p className="text-sm text-amber-600 font-medium">{item.year}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )

      case "certifications":
        return (
          <div className="grid md:grid-cols-2 gap-6 animate-slide-up">
            {items.map((item, index) => (
              <Card 
                key={index} 
                className="group backdrop-blur-xl bg-white/30 border border-purple-200/50 shadow-lg rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-500"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-md">
                      <FiAward className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-purple-700 group-hover:text-purple-600 transition-colors">
                        {item.title || item.name}
                      </h4>
                      {item.institution && (
                        <p className="text-base font-semibold text-purple-600 mt-1">{item.institution}</p>
                      )}
                    </div>
                  </div>
                  {item.description && (
                    <div className="p-3 rounded-lg bg-white/30 backdrop-blur-md border border-purple-200/50">
                      <p className="text-gray-700 leading-relaxed text-sm">{item.description}</p>
                    </div>
                  )}
                  {item.year && (
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
                      <span className="text-purple-600 font-medium text-sm">Certified {item.year}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )

      default:
        return (
          <div className="grid md:grid-cols-2 gap-6 animate-slide-up">
            {items.map((item, index) => (
              <Card 
                key={index} 
                className="group backdrop-blur-xl bg-white/30 border border-gray-200/50 shadow-lg rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-500"
              >
                <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-gray-400 to-gray-500 group-hover:w-2 transition-all duration-300"></div>
                <CardContent className="p-6 space-y-3">
                  <h4 className="text-lg font-bold text-gray-700 group-hover:text-gray-600 transition-colors">
                    {item.title || item.name}
                  </h4>
                  {item.institution && (
                    <p className="text-base font-semibold text-gray-600">{item.institution}</p>
                  )}
                  {item.description && (
                    <p className="text-gray-700 leading-relaxed text-sm">{item.description}</p>
                  )}
                  {item.year && (
                    <p className="text-sm text-gray-600 font-medium">{item.year}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )
    }
  }

  const getSectionName = (key) => {
    const names = {
      about: "About",
      overview: "Overview",
      interests: "Interests",
      technicalSkills: "Technical Skills",
      teaching: "Teaching",
      certifications: "Certifications",
      invitedTalks: "Invited Talks",
      research: "Research",
      journals: "Journals",
      conferences: "Conferences",
      books: "Books",
      patents: "Patents",
      industryInteraction: "Industry Interaction",
    }
    return names[key] || key
  }

  const availableSections = ["about", ...Object.keys(data.sections)]

  return (
    <div className={`min-h-screen bg-gradient-to-t from-amber-50 via-pink-50 to-purple-50 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      {/* Header */}
      <header className="relative bg-gradient-to-r from-amber-100 to-purple-100 py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10"></div>
        <div className="container mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center gap-10">
          <div className="relative w-48 h-48 lg:w-64 lg:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white/50">
            <Image
              src="/images/profile.jpeg"
              alt={data.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-300/30 to-purple-300/30 animate-pulse"></div>
          </div>
          <div className="text-center lg:text-left max-w-3xl space-y-6">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-purple-600">
              {data.name}
            </h1>
            <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed">{data.title}</p>
            <p className="text-gray-700 max-w-2xl">{data.bio}</p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="px-6 py-2 bg-gradient-to-r from-amber-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-all duration-300"
              >
                Explore My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-2 border-2 border-amber-400 text-amber-500 font-semibold rounded-lg backdrop-blur-md bg-white/20 hover:bg-white/40 transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 lg:px-20">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-purple-600 mb-10">
            About Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white/30 backdrop-blur-md rounded-lg p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="text-amber-500 text-2xl mb-4">🎓</div>
              <h3 className="font-semibold text-lg text-gray-800">Ph.D. in Web Technologies</h3>
              <p className="text-gray-700 text-sm">Awarded by Top University, specializing in modern web development and design.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-md rounded-lg p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="text-pink-500 text-2xl mb-4">💻</div>
              <h3 className="font-semibold text-lg text-gray-800">Full-Stack Developer</h3>
              <p className="text-gray-700 text-sm">Creating modern web apps with Next.js, Tailwind CSS, and TypeScript.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-md rounded-lg p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="text-purple-500 text-2xl mb-4">🌟</div>
              <h3 className="font-semibold text-lg text-gray-800">5+ Years Experience</h3>
              <p className="text-gray-700 text-sm">Building responsive and scalable web applications across diverse projects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/30 border-b border-amber-200/50 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap justify-center gap-2">
            {availableSections.map((sectionKey) => {
              const IconComponent = sectionIcons[sectionKey]
              const isActive = activeSection === sectionKey

              return (
                <button
                  key={sectionKey}
                  onClick={() => setActiveSection(sectionKey)}
                  className={`group relative flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500 to-pink-500 text-white shadow-lg"
                      : "bg-white/50 text-gray-700 border border-amber-200/50 hover:bg-white/70"
                  } backdrop-blur-sm`}
                >
                  {IconComponent && (
                    <IconComponent
                      className={`w-4 h-4 ${isActive ? "text-white" : "text-gray-500 group-hover:text-gray-700"}`}
                    />
                  )}
                  <span>{getSectionName(sectionKey)}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content (Projects Section) */}
      <main className="max-w-7xl mx-auto px-8 py-12" id="projects">
        <div className="space-y-8">
          <div className="flex items-center gap-4 mb-8 animate-slide-up">
            {sectionIcons[activeSection] && (
              <div className="p-3 bg-gradient-to-r from-amber-500 to-pink-500 rounded-lg shadow-lg">
                {(() => {
                  const IconComponent = sectionIcons[activeSection]
                  return <IconComponent className="w-6 h-6 text-white" />
                })()}
              </div>
            )}
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-purple-600">
              {getSectionName(activeSection)}
            </h2>
          </div>
          <div className="transform transition-all duration-500">
            {renderContent(activeSection, data.sections[activeSection])}
          </div>
        </div>
      </main>

      {/* Achievements Section */}
      <section className="bg-gradient-to-r from-purple-50 to-amber-50 py-16">
        <div className="container mx-auto px-6 lg:px-20">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-purple-600 mb-10">
            Achievements & Impact
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "80+", label: "Publications", color: "amber" },
              { value: "18+", label: "Years Experience", color: "pink" },
              { value: "200+", label: "Students Mentored", color: "purple" },
              { value: "50+", label: "Projects Guided", color: "amber" },
            ].map((stat, i) => (
              <div key={i} className={`bg-${stat.color}-50/30 backdrop-blur-md border border-${stat.color}-200/50 rounded-lg p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300`}>
                <h3 className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</h3>
                <p className="text-gray-700 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-16" id="contact">
        <div className="container mx-auto px-6 lg:px-20">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-purple-600 mb-10">
            Academic Inquiries & Collaboration
          </h2>
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 bg-white/30 backdrop-blur-md rounded-lg p-6 shadow-lg border border-amber-200/50">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">📌 Contact Information</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-center gap-3">
                  <span className="bg-amber-100 text-amber-600 p-2 rounded-full">👤</span>
                  <span><strong>Name:</strong> Dr. Anup Ingle</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-amber-100 text-amber-600 p-2 rounded-full">📞</span>
                  <span><strong>Phone:</strong> +91-9325383604 (Primary)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-amber-100 text-amber-600 p-2 rounded-full">✉</span>
                  <span><strong>Email:</strong> anup.ingle@viit.ac.in</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-amber-100 text-amber-600 p-2 rounded-full">📍</span>
                  <span>
                    <strong>Office:</strong> Department of Electronics & Telecommunication, 
                    VIIT, Pune, Maharashtra
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="bg-amber-100 text-amber-600 p-2 rounded-full">⏰</span>
                  <span>
                    <strong>Availability:</strong> Mon–Fri: 10:00 AM - 5:00 PM <br /> By appointment only
                  </span>
                </li>
              </ul>
            </div>
            <div className="flex-1 bg-white/30 backdrop-blur-md rounded-lg p-6 shadow-lg border border-amber-200/50">
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name *"
                  className="w-full border border-amber-200/50 rounded-lg p-3 bg-white/50 backdrop-blur-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  className="w-full border border-amber-200/50 rounded-lg p-3 bg-white/50 backdrop-blur-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                />
                <select
                  className="w-full border border-amber-200/50 rounded-lg p-3 bg-white/50 backdrop-blur-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                >
                  <option value="">Select inquiry type *</option>
                  <option value="research">Research Collaboration</option>
                  <option value="guidance">Student Guidance</option>
                  <option value="academic">Academic Discussion</option>
                </select>
                <textarea
                  placeholder="Message *"
                  rows={4}
                  className="w-full border border-amber-200/50 rounded-lg p-3 bg-white/50 backdrop-blur-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                ></textarea>
                <label className="flex items-start gap-2 text-sm text-gray-600">
                  <input type="checkbox" className="mt-1 accent-amber-600" required />
                  I consent to the processing of my personal data for academic communication purposes.
                </label>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-pink-500 text-white font-semibold py-3 rounded-lg shadow-md hover:scale-105 transition-all duration-300"
                >
                  🚀 Send Academic Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-50 to-purple-50 border-t border-amber-200/50 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">About</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Passionate developer crafting clean, scalable, and human-centered
                digital experiences with modern technologies.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#about" className="text-gray-700 hover:text-amber-500 transition">About</a>
                </li>
                <li>
                  <a href="#projects" className="text-gray-700 hover:text-amber-500 transition">Research</a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-700 hover:text-amber-500 transition">Contact</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Connect</h3>
              <div className="flex justify-center md:justify-start gap-3">
                <a
                  href="mailto:anup.ingle@viit.ac.in"
                  className="p-2 rounded-full bg-white/50 backdrop-blur-md hover:bg-amber-500 hover:text-white transition"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/50 backdrop-blur-md hover:bg-amber-500 hover:text-white transition"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/50 backdrop-blur-md hover:bg-amber-500 hover:text-white transition"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://twitter.com/yourhandle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/50 backdrop-blur-md hover:bg-amber-500 hover:text-white transition"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-amber-200/50 mt-8 pt-4 text-center text-sm text-gray-700">
            <p>© {new Date().getFullYear()} {data.name}. All rights reserved.</p>
            <p className="mt-2">
              Built with <span className="text-pink-500">♥</span> using Next.js
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}