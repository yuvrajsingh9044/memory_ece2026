import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ParticlesBackground from "../components/ParticlesBackground";
import { useAuth } from "../context/AuthContext";
import AuthModal from "../components/AuthModal";

const Home = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { currentUser, isAuthModalOpen, openAuthModal, closeAuthModal, login } = useAuth();

  const handleEnter = () => {
    setIsLoading(true);
    const audio = new Audio("/music.mp3");
    audio.play().catch(() => {
      // Ignore audio errors
    });
    setTimeout(() => {
      navigate("/memories");
    }, 1000);
  };

  const features = [
    {
      icon: "📸",
      title: "Photo Gallery",
      description: "Relive every precious moment captured during our journey",
      gradient: "from-pink-500 to-orange-500"
    },
    {
      icon: "👥",
      title: "Class Directory",
      description: "Connect with classmates and stay in touch forever",
      gradient: "from-blue-500 to-teal-500"
    },
    {
      icon: "🏆",
      title: "Achievements",
      description: "Celebrate our collective success and individual triumphs",
      gradient: "from-orange-500 to-yellow-500"
    },
    {
      icon: "📚",
      title: "Learning Journey",
      description: "Track our academic growth and knowledge milestones",
      gradient: "from-green-500 to-blue-500"
    },
    {
      icon: "🎉",
      title: "Events & Celebrations",
      description: "Remember all the fun times and special occasions",
      gradient: "from-pink-500 to-red-500"
    },
    {
      icon: "💡",
      title: "Innovation Hub",
      description: "Showcase our projects and creative endeavors",
      gradient: "from-purple-500 to-yellow-500"
    }
  ];

  const stats = [
    { icon: "👨‍🎓", number: "70+", label: "Students" },
    { icon: "👨‍🏫", number: "25+", label: "Faculty" },
    { icon: "📅", number: "4", label: "Years" },
    { icon: "∞", number: "∞", label: "Memories" }
  ];

  return (
    <>
      <ParticlesBackground />

      {/* Sign In Button / User Icon - Top Right Corner */}
      <motion.div
        className="fixed top-4 sm:top-6 right-4 sm:right-6 z-50"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {!currentUser ? (
          <motion.button
            onClick={openAuthModal}
            className="btn-primary text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-3 font-medium"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <i className="fas fa-sign-in-alt mr-1 sm:mr-2"></i>
            <span className="hidden sm:inline">Sign In</span>
            <span className="sm:hidden">Login</span>
          </motion.button>
        ) : (
          <motion.div
            className="flex items-center space-x-3 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <i className="fas fa-user text-white text-sm"></i>
            </div>
            <span className="text-white text-sm font-medium hidden sm:block">
              {currentUser.name || currentUser.email}
            </span>
          </motion.div>
        )}
      </motion.div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        onLogin={login}
      />

      {/* Hero Section */}
      <motion.section
        className="pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Logo */}
        <motion.div
          className="mb-6 sm:mb-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
            <i className="fas fa-microchip text-xl sm:text-2xl text-white"></i>
          </div>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            ECE 2022-26 Memories 🎓
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8 px-4"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Embark on a nostalgic journey through our shared experiences, achievements, and unforgettable moments that shaped our academic adventure.
        </motion.p>

        <motion.button
          onClick={handleEnter}
          className="btn-primary text-lg sm:text-xl px-6 sm:px-8 py-3 sm:py-4 font-semibold"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
              Loading...
            </div>
          ) : (
            <>
              🚀 Enter the Journey
            </>
          )}
        </motion.button>
      </motion.section>

      {/* Features Grid */}
      <motion.section
        className="py-24 px-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16 sm:mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Explore Our{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                Digital Campus
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              Discover every aspect of our journey through interactive sections designed to showcase our memories, achievements, and connections.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="glass p-8 rounded-3xl text-center hover-lift cursor-pointer border border-white/10 backdrop-blur-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.03 }}
                onClick={() => {
                  if (feature.title === "Photo Gallery") {
                    navigate("/memories");
                  } else if (feature.title === "Class Directory") {
                    navigate("/students");
                  } else if (feature.title === "Achievements") {
                    navigate("/footprints");
                  } else if (feature.title === "Learning Journey") {
                    navigate("/faculty");
                  } else if (feature.title === "Events & Celebrations") {
                    navigate("/memories");
                  } else if (feature.title === "Innovation Hub") {
                    navigate("/footprints");
                  }
                }}
              >
                <div className={`w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-3xl sm:text-4xl shadow-2xl`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed text-base sm:text-lg">{feature.description}</p>
                <div className="mt-6">
                  <div className="w-8 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Statistics Section */}
      <motion.section
        className="py-24 px-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                Numbers
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
              A glimpse into the scale and impact of our ECE 2022-26 batch journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="glass p-8 rounded-3xl text-center border border-white/10 backdrop-blur-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{stat.icon}</div>
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-3 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">{stat.number}</div>
                <div className="text-gray-300 font-semibold text-base sm:text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Call to Action Section */}
      <motion.section
        className="py-24 px-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.4 }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="glass p-16 rounded-3xl text-center border border-white/10 backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.6, duration: 0.5 }}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 sm:mb-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
              <i className="fas fa-rocket text-2xl sm:text-3xl text-white"></i>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Ready to Relive the{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                Magic?
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 sm:mb-10 leading-relaxed max-w-3xl mx-auto px-4">
              Join us in celebrating our journey, achievements, and the bonds that will last a lifetime.
              Every memory, every moment, every connection awaits you.
            </p>
            <motion.button
              onClick={handleEnter}
              className="btn-primary text-lg sm:text-xl px-8 sm:px-10 py-4 sm:py-5 font-semibold"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fas fa-rocket mr-3"></i>
              Start Exploring Now ✨
            </motion.button>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default Home;