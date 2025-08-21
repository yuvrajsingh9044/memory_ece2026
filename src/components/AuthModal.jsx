import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { validateCredentials, validateRegistration } from "../services/authService";

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    rollNo: "",
    name: "",
    userType: "student"
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!isLogin) {
      if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm password";
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords don't match";
      if (!formData.name) newErrors.name = "Name is required";
      if (formData.userType === "student" && !formData.rollNo) newErrors.rollNo = "Roll number required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setValidationMessage("");

    try {
      if (isLogin) {
        // Validate credentials against student/faculty data
        const result = validateCredentials(formData.email, formData.password, formData.userType);
        if (!result.success) {
          setValidationMessage(result.message || "Invalid credentials");
          return;
        }
        onLogin(result.user);
        onClose();
      } else {
        // Validate registration
        const validation = validateRegistration(formData.email, formData.rollNo, formData.userType);
        if (!validation.success) {
          setValidationMessage(validation.message);
          return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.email === formData.email)) {
          setValidationMessage("User already exists");
          return;
        }

        const newUser = {
          id: Date.now(),
          ...formData,
          createdAt: new Date().toISOString()
        };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        onLogin(newUser);
        onClose();
      }
    } catch (error) {
      setValidationMessage("An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setValidationMessage("Please contact the administrator to reset your password.");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          className="bg-gray-900/95 backdrop-blur-xl p-8 rounded-3xl w-full max-w-md relative border border-white/20 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-300"
          >
            <i className="fas fa-times text-xl"></i>
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
              <i className="fas fa-user-circle text-2xl text-white"></i>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              {isLogin ? "Welcome Back" : "Join Our Community"}
            </h2>
            <p className="text-gray-300">
              {isLogin ? "Sign in to your account" : "Create your account"}
            </p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex bg-white/10 rounded-xl p-1 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${isLogin
                ? "bg-white/20 text-white shadow-lg"
                : "text-gray-300 hover:text-white"
                }`}
            >
              <i className="fas fa-sign-in-alt mr-2"></i>
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${!isLogin
                ? "bg-white/20 text-white shadow-lg"
                : "text-gray-300 hover:text-white"
                }`}
            >
              <i className="fas fa-user-plus mr-2"></i>
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">I am a:</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, userType: "student" }))}
                    className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${formData.userType === "student"
                      ? "bg-purple-500 text-white shadow-lg"
                      : "bg-white/10 text-gray-300 hover:text-white"
                      }`}
                  >
                    👨‍🎓 Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, userType: "faculty" }))}
                    className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${formData.userType === "faculty"
                      ? "bg-purple-500 text-white shadow-lg"
                      : "bg-white/10 text-gray-300 hover:text-white"
                      }`}
                  >
                    👨‍🏫 Faculty
                  </button>
                </div>
              </div>
            )}

            {!isLogin && (
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/20 border border-white/40 rounded-lg text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>
            )}

            {!isLogin && formData.userType === "student" && (
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Roll Number</label>
                <input
                  type="text"
                  name="rollNo"
                  value={formData.rollNo}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/20 border border-white/40 rounded-lg text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                  placeholder="2201100300001"
                />
                {errors.rollNo && <p className="text-red-400 text-sm mt-1">{errors.rollNo}</p>}
                <p className="text-gray-400 text-xs mt-1">Format: 2201100300001-22011000300067</p>
              </div>
            )}

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white/20 border border-white/40 rounded-lg text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                placeholder="your.email@example.com"
              />
              {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white/20 border border-white/40 rounded-lg text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your password"
              />
              {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
            </div>

            {!isLogin && (
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/20 border border-white/40 rounded-lg text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>
            )}

            {validationMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg"
              >
                <p className="text-red-400 text-sm text-center">{validationMessage}</p>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-4 text-lg font-semibold mt-6"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {isLogin ? "Signing In..." : "Creating Account..."}
                </div>
              ) : (
                <>
                  <i className={`fas ${isLogin ? 'fa-sign-in-alt' : 'fa-user-plus'} mr-2`}></i>
                  {isLogin ? "Sign In" : "Create Account"}
                </>
              )}
            </motion.button>
          </form>

          {/* Bottom Options */}
          <div className="text-center mt-6 space-y-3">
            {/* Demo Credentials Info */}
            {isLogin && (
              <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg mb-3">
                <p className="text-blue-300 text-sm">
                  <strong>Demo Credentials:</strong><br />
                  <span className="text-xs">
                    Student: yuvrajmail9044@gmail.com / Yuvraj@9044<br />
                    Faculty: faculty1@gmail.com / Faculty@123
                  </span>
                </p>
              </div>
            )}

            {/* Toggle between Login/Signup */}
            <p className="text-gray-400 text-sm">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </p>

            {/* Forgot Password (only for login) */}
            {isLogin && (
              <button
                onClick={handleForgotPassword}
                className="text-gray-400 hover:text-gray-300 text-sm transition-colors"
              >
                <i className="fas fa-question-circle mr-1"></i>
                Forgot Password?
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AuthModal;
