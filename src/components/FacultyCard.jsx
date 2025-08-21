import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const FacultyCard = ({ name, designation, photo, email, linkedin, facebook, instagram, phone, quote, subjects }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const validSubjects = subjects && Array.isArray(subjects) ? subjects.filter(subject =>
    subject && subject.name && subject.session
  ) : [];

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
      condition: instagram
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
      condition: linkedin
    },
    {
      icon: "fas fa-phone",
      href: phone ? `tel:${phone}` : null,
      color: "text-green-500 hover:text-green-600",
      title: phone || "Phone not available",
      condition: phone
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
      className="card p-4 text-center hover-lift cursor-pointer overflow-hidden relative bg-gradient-to-br from-white via-gray-50 to-gray-100 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      {/* Profile Image */}
      <motion.div
        className="w-24 h-24 mx-auto mb-4 relative"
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
              e.target.src = "/faculty/default.jpg";
            }}
          />
        </div>
      </motion.div>

      {/* Name */}
      <motion.h3
        className="text-lg font-bold text-gray-800 mb-1 group-hover:text-purple-600 transition-colors duration-300"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {name}
      </motion.h3>

      {/* Designation */}
      <motion.p
        className="text-xs text-purple-600 font-semibold mb-2"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        {designation}
      </motion.p>

      {/* Quote */}
      <motion.p
        className="text-xs italic text-gray-600 mt-1 leading-relaxed mb-3"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        "{quote}"
      </motion.p>

      {/* Subjects Taught */}
      {validSubjects.length > 0 && (
        <motion.div
          className="mb-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Subjects Taught:</h4>
          <div className="space-y-1">
            {validSubjects.map((subject, index) => (
              <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                <span className="font-medium">{subject.name}</span>
                <span className="text-gray-500 ml-1">({subject.session})</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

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

export default FacultyCard;