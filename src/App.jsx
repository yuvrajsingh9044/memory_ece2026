import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Navbar from "./components/Navbar";
import ParticlesBackground from "./components/ParticlesBackground";

const App = () => {
  const [entered, setEntered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    const audio = new Audio("/music.mp3");
    audio.play().catch(() => {
      // Handle audio play error silently
    });

    setEntered(true);
    setTimeout(() => navigate("/memories"), 1500);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="loading-spinner mx-auto mb-4"></div>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white text-xl font-semibold"
          >
            Loading Memories...
          </motion.h2>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <ParticlesBackground />
      <Navbar />

      <AnimatePresence>
        {!entered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-40"
          >
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>

            <motion.div
              ref={ref}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 text-center max-w-4xl mx-auto px-6"
            >
              {/* Main Title */}
              <motion.h1
                initial={{ y: 50, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
              >
                <span className="text-gradient">Welcome to</span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                  ECE 2022–26
                </span>
                <br />
                <span className="text-3xl md:text-5xl text-yellow-300 animate-pulse">
                  Memories 🎓
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl text-gray-200 mb-8 font-light"
              >
                Embark on a journey through our shared experiences, achievements, and unforgettable moments
              </motion.p>

              {/* Features Grid */}
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
              >
                {[
                  { icon: "📸", title: "Photo Gallery", desc: "Relive every moment" },
                  { icon: "👥", title: "Class Directory", desc: "Connect with classmates" },
                  { icon: "🏆", title: "Achievements", desc: "Celebrate our success" }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass p-6 rounded-2xl text-center hover-lift"
                  >
                    <div className="text-4xl mb-3">{feature.icon}</div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-300 text-sm">{feature.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Enter Button */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEnter}
                  className="btn-primary text-lg px-12 py-4 text-xl font-bold animate-pulse-glow"
                >
                  <span className="flex items-center space-x-2">
                    <span>🚀</span>
                    <span>Enter the Journey</span>
                    <span>🚀</span>
                  </span>
                </motion.button>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 left-10 text-4xl opacity-30"
              >
                🎓
              </motion.div>
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 right-10 text-3xl opacity-30"
              >
                📚
              </motion.div>
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 left-20 text-2xl opacity-30"
              >
                ⭐
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
