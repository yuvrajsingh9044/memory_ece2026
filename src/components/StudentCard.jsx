import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const badgeTooltip = {
  "↘️": { text: "Branch Change - IN", color: "bg-green-100 text-green-700 border-green-400" },
  "↖️": { text: "Branch Change - OUT", color: "bg-red-100 text-red-700 border-red-400" },
  "❌": { text: "Year Back / Left", color: "bg-gray-100 text-gray-700 border-gray-400" },
  "📶": { text: "Lateral Entry", color: "bg-blue-100 text-blue-700 border-blue-400" },
};

const StudentCard = ({ name, photo, email, instagram, linkedin, facebook, github, phone, quote, badge }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const badgeStyle = badgeTooltip[badge];

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const socialLinks = [
    {
      icon: "fas fa-envelope",
      href: email ? `mailto:${email}` : null,
      color: "text-red-500 hover:text-red-600",
      title: email || "Email not available",
      condition: email
    },
    {
      icon: "fab fa-instagram",
      href: instagram,
      color: "text-pink-500 hover:text-pink-600",
      title: "Instagram",
      condition: instagram && instagram !== "https://instagram.com/"
    },
    {
      icon: "fab fa-facebook",
      href: facebook,
      color: "text-blue-700 hover:text-blue-800",
      title: "Facebook",
      condition: facebook
    },
    {
      icon: "fab fa-linkedin",
      href: linkedin,
      color: "text-blue-600 hover:text-blue-700",
      title: "LinkedIn",
      condition: linkedin && linkedin !== "https://linkedin.com/in/"
    },
    {
      icon: "fab fa-github",
      href: github,
      color: "text-gray-800 hover:text-gray-900",
      title: "GitHub",
      condition: github
    },
    {
      icon: "fas fa-phone",
      href: phone ? `tel:${phone}` : null,
      color: "text-green-500 hover:text-green-600",
      title: phone || "Phone not available",
      condition: phone && phone !== "+91 1000000100"
    },
  ];

  const handleSocialClick = (link) => {
    if (link.href) {
      window.open(link.href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{
        scale: 1.02,
        y: -5,
        transition: { duration: 0.2 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="card p-6 text-center hover-lift cursor-pointer overflow-hidden relative bg-gradient-to-br from-white via-gray-50 to-gray-100 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      {/* Badge with Enhanced Tooltip */}
      {badge && badgeStyle && (
        <div className="relative">
          <motion.div
            whileHover={{ scale: 1.1 }}
            onHoverStart={() => setShowTooltip(true)}
            onHoverEnd={() => setShowTooltip(false)}
            className={`absolute top-2 left-2 px-3 py-1 text-sm rounded-full border-2 font-semibold z-20 ${badgeStyle.color} shadow-lg`}
          >
            {badge}
          </motion.div>

          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute top-12 left-2 z-30 bg-black text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap shadow-xl"
              >
                {badgeStyle.text}
                <div className="absolute -top-1 left-4 w-2 h-2 bg-black transform rotate-45"></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Profile Image */}
      <motion.div
        className="w-28 h-28 mx-auto mb-6 relative"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 p-1">
          <img
            src={photo}
            alt={name}
            className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
            loading="lazy"
            onError={(e) => {
              e.target.src = "/students/default.jpg";
            }}
          />
        </div>
      </motion.div>

      {/* Name */}
      <motion.h3
        className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {name}
      </motion.h3>

      {/* Quote */}
      <motion.p
        className="text-sm italic text-gray-600 mt-2 leading-relaxed mb-4"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        "{quote}"
      </motion.p>

      {/* Social Media Icons */}
      <motion.div
        className="flex justify-center gap-3 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        {socialLinks.filter(link => link.condition).map((link, index) => (
          <motion.button
            key={index}
            onClick={() => handleSocialClick(link)}
            title={link.title}
            whileHover={{
              scale: 1.2,
              y: -3,
            }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={`${link.color} text-lg social-icon ${!link.href ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} hover:scale-110 transition-transform duration-200`}
            disabled={!link.href}
          >
            <i className={link.icon}></i>
          </motion.button>
        ))}
      </motion.div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg"></div>
    </motion.div>
  );
};

export default StudentCard;
