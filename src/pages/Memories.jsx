import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useInView as useInViewObserver } from "react-intersection-observer";
import Navbar from "../components/Navbar";
import ParticlesBackground from "../components/ParticlesBackground";

const images = {
  kreedakumbh: Object.values(import.meta.glob("/src/assets/images/kreedakumbh/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  aikyam: Object.values(import.meta.glob("/src/assets/images/aikyam/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  classroom: Object.values(import.meta.glob("/src/assets/images/classroom/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  groups: Object.values(import.meta.glob("/src/assets/images/groups/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  webathon: Object.values(import.meta.glob("/src/assets/images/webathon/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  farewell: Object.values(import.meta.glob("/src/assets/images/farewell/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
};

const sections = [
  { title: "Kreeda-Kumbh", desc: "A celebration of unity, talent, and energy — our biggest cultural event!", key: "kreedakumbh", icon: "🎭" },
  { title: "Aikyam 2.0", desc: "A celebration of unity, talent, and energy — our biggest cultural event!", key: "aikyam", icon: "🌟" },
  { title: "Classroom Chronicles", desc: "Memorable moments from our time together — from lectures to laughs.", key: "classroom", icon: "📚" },
  { title: "Group Galore", desc: "Snapshots from every squad and circle — friends that became family.", key: "groups", icon: "👥" },
  { title: "Webathon 2.0", desc: "A throwback to our first technical adventure — code, chaos, and caffeine!", key: "webathon", icon: "💻" },
  { title: "Farewell Moments", desc: "Bittersweet smiles, last hugs, and unforgettable goodbyes.", key: "farewell", icon: "🎉" },
];

const MemoryCard = ({ src, alt, index }) => {
  const [ref, inView] = useInViewObserver({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="memory-card group"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={src}
          alt={alt}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 text-white">
            <p className="text-sm font-medium">Memory #{index + 1}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Memories = () => {
  const [visibleCounts, setVisibleCounts] = useState({});

  useEffect(() => {
    const init = {};
    sections.forEach((s) => (init[s.key] = 12));
    setVisibleCounts(init);
  }, []);

  const loadMore = (key) => {
    setVisibleCounts((prev) => ({
      ...prev,
      [key]: images[key].length, // Load all images in that section
    }));
  };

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
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Echoes of
          </span>
          <br />
          <span className="text-yellow-300 animate-pulse">
            ECE 2026
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Not just a batch — a forever bond in memory, code, antennas and chaos.
        </motion.p>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-3xl text-white/60"
        >
          ↓
        </motion.div>
      </motion.section>

      {/* Memory Sections */}
      {sections.map((section, idx) => {
        const allImages = images[section.key] || [];
        const visible = visibleCounts[section.key] || 0;
        const visibleImages = allImages.slice(0, visible);

        return (
          <motion.section
            key={idx}
            className="py-20 px-6 relative z-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="max-w-7xl mx-auto">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-3xl shadow-lg"
                >
                  {section.icon}
                </motion.div>

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                  {section.title}
                </h2>

                <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                  {section.desc}
                </p>
              </motion.div>

              <motion.div
                className="memory-grid"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                {visibleImages.map((src, i) => (
                  <MemoryCard
                    key={i}
                    src={src}
                    alt={`${section.title} ${i + 1}`}
                    index={i}
                  />
                ))}
              </motion.div>

              {visible < allImages.length && (
                <motion.div
                  className="flex justify-center mt-12"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => loadMore(section.key)}
                    className="btn-primary"
                  >
                    Load More Memories
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.section>
        );
      })}

      {/* Enhanced Footer */}
      <motion.footer
        className="footer relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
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

export default Memories;
