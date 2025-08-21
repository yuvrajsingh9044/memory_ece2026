import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import ParticlesBackground from "../components/ParticlesBackground";

const achievements = [
  {
    category: "Academic Excellence",
    icon: "🎓",
    items: [
      {
        title: "University Toppers",
        description: "Multiple students secured top positions in AKTU examinations",
        year: "2022-2026",
        stats: "15+ Toppers"
      },
      {
        title: "Research Publications",
        description: "Published papers in international conferences and journals",
        year: "2023-2025",
        stats: "25+ Papers"
      },
      {
        title: "Patent Filings",
        description: "Innovative projects leading to patent applications",
        year: "2024-2025",
        stats: "8 Patents"
      }
    ]
  },
  {
    category: "Technical Competitions",
    icon: "🏆",
    items: [
      {
        title: "Hackathon Winners",
        description: "Won multiple hackathons at national and state levels",
        year: "2023-2025",
        stats: "12 Wins"
      },
      {
        title: "Coding Competitions",
        description: "Outstanding performance in various coding contests",
        year: "2022-2026",
        stats: "50+ Awards"
      },
      {
        title: "Project Competitions",
        description: "Innovative projects recognized at technical fests",
        year: "2023-2025",
        stats: "30+ Projects"
      }
    ]
  },
  {
    category: "Cultural Achievements",
    icon: "🎭",
    items: [
      {
        title: "Cultural Fest Winners",
        description: "Dominating performances in music, dance, and drama",
        year: "2022-2026",
        stats: "20+ Events"
      },
      {
        title: "Sports Champions",
        description: "Excellence in various sports and athletic events",
        year: "2022-2026",
        stats: "15+ Medals"
      },
      {
        title: "Literary Competitions",
        description: "Outstanding achievements in debate and writing",
        year: "2023-2025",
        stats: "10+ Awards"
      }
    ]
  },
  {
    category: "Leadership & Innovation",
    icon: "🌟",
    items: [
      {
        title: "Student Organizations",
        description: "Active leadership in technical and cultural clubs",
        year: "2022-2026",
        stats: "8+ Positions"
      },
      {
        title: "Startup Ventures",
        description: "Successful entrepreneurial initiatives and startups",
        year: "2024-2025",
        stats: "5 Startups"
      },
      {
        title: "Social Impact Projects",
        description: "Community service and social responsibility initiatives",
        year: "2023-2025",
        stats: "12 Projects"
      }
    ]
  }
];

const milestones = [
  {
    year: "2022",
    title: "Journey Begins",
    description: "Fresh faces, new dreams, and the start of an incredible journey together.",
    icon: "🚀"
  },
  {
    year: "2023",
    title: "First Year Success",
    description: "Adapted to college life, formed friendships, and achieved academic milestones.",
    icon: "📚"
  },
  {
    year: "2024",
    title: "Technical Growth",
    description: "Deepened technical knowledge, participated in competitions, and started research.",
    icon: "💻"
  },
  {
    year: "2025",
    title: "Innovation & Leadership",
    description: "Led projects, mentored juniors, and prepared for the professional world.",
    icon: "🎯"
  },
  {
    year: "2026",
    title: "Graduation & Beyond",
    description: "Ready to make our mark in the world with the skills and memories we've built.",
    icon: "🎓"
  }
];

const Footprints = () => {
  const [activeCategory, setActiveCategory] = useState("Academic Excellence");

  return (
    <>
      <ParticlesBackground />
      <Navbar />

      {/* Hero Section */}
      <motion.section
        className="pt-32 pb-20 min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Our
          </span>
          <br />
          <span className="text-yellow-300">
            Footprints
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Every achievement, every milestone, every memory that defines our journey through ECE 2022-26.
        </motion.p>
      </motion.section>

      {/* Journey Timeline */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Our Journey Through Time
          </motion.h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                className={`flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1 + index * 0.2 }}
              >
                {/* Content */}
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="glass p-6 rounded-2xl">
                    <div className="text-4xl mb-4">{milestone.icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-2">{milestone.year}</h3>
                    <h4 className="text-xl font-semibold text-purple-300 mb-3">{milestone.title}</h4>
                    <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="relative z-10">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>

                {/* Empty space for alignment */}
                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Achievements Section */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            Our Achievements
          </motion.h2>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {achievements.map((category) => (
              <motion.button
                key={category.category}
                onClick={() => setActiveCategory(category.category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeCategory === category.category
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="mr-2">{category.icon}</span>
                {category.category}
              </motion.button>
            ))}
          </div>

          {/* Achievement Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            layout
          >
            {achievements
              .find(cat => cat.category === activeCategory)
              ?.items.map((item, index) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-6 hover-lift"
                >
                  <div className="text-center">
                    <div className="text-3xl mb-4">{item.icon || "🏆"}</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-purple-600 font-semibold">{item.year}</span>
                      <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full font-semibold">
                        {item.stats}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Statistics Section */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            By The Numbers
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: "70+", label: "Students", icon: "👥" },
              { number: "12", label: "Faculty", icon: "👨‍🏫" },
              { number: "100+", label: "Achievements", icon: "🏆" },
              { number: "4", label: "Years", icon: "📅" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 2 + index * 0.1 }}
              >
                <div className="glass p-6 rounded-2xl">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-300 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* High Standard Footer */}
      <motion.footer
        className="footer relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="footer-content">
            <div className="footer-section">
              <h3>ECE 2022-26</h3>
              <p>A journey of four years filled with learning, laughter, and lifelong friendships.</p>
            </div>

            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="/">Home</a></li>
                <li><a href="/memories">Memories</a></li>
                <li><a href="/students">Students</a></li>
                <li><a href="/faculty">Faculty</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Connect</h3>
              <ul className="footer-links">
                <li><a href="mailto:contact@ece2026.com">Email Us</a></li>
                <li><a href="https://linkedin.com">LinkedIn</a></li>
                <li><a href="https://instagram.com">Instagram</a></li>
                <li><a href="https://github.com">GitHub</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© IERT Electronics Department Batch 2022–26 · Made with ❤ by{" "}
              <a
                href="https://linkedin.com/in/yuvrajsingh001"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 transition-colors"
              >
                Yuvraj
              </a>
            </p>
          </div>
        </div>
      </motion.footer>
    </>
  );
};

export default Footprints;
