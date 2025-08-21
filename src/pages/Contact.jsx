import React, { useState } from "react";
import { motion } from "framer-motion";
import ParticlesBackground from "../components/ParticlesBackground";
import Navbar from "../components/Navbar";

const Contact = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		subject: "",
		message: ""
	});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		// Simulate form submission
		setTimeout(() => {
			setIsSubmitting(false);
			setFormData({ name: "", email: "", subject: "", message: "" });
			alert("Message sent successfully! We'll get back to you soon.");
		}, 2000);
	};

	return (
		<div className="min-h-screen relative overflow-hidden">
			<ParticlesBackground />
			<Navbar />

			{/* Hero Section */}
			<motion.section
				initial={{ opacity: 0, y: 50 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8"
			>
				<div className="max-w-7xl mx-auto text-center">
					<motion.div
						initial={{ scale: 0.8, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ delay: 0.2, duration: 0.6 }}
						className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl"
					>
						<i className="fas fa-phone text-4xl text-white"></i>
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.3, duration: 0.6 }}
						className="text-5xl md:text-6xl font-bold text-white mb-6"
					>
						Contact Us
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.4, duration: 0.6 }}
						className="text-xl text-gray-300 max-w-3xl mx-auto"
					>
						Get in touch with our department faculty and staff. We're here to help you with any questions or concerns.
					</motion.p>
				</div>
			</motion.section>

			{/* Department Information */}
			<motion.section
				initial={{ opacity: 0, y: 50 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.5, duration: 0.8 }}
				className="relative px-4 sm:px-6 lg:px-8 pb-20"
			>
				<div className="max-w-7xl mx-auto">
					{/* Department Overview */}
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.6, duration: 0.8 }}
						className="glass p-8 rounded-3xl border border-white/10 mb-12"
					>
						<div className="text-center">
							<div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-xl">
								<i className="fas fa-university text-white text-2xl"></i>
							</div>
							<h2 className="text-3xl font-bold text-white mb-4">Electronics & Communication Engineering</h2>
							<p className="text-gray-300 text-lg mb-4">Institute of Engineering & Rural Technology</p>
							<p className="text-gray-400">Prayagraj, Uttar Pradesh 211002, India</p>
						</div>
					</motion.div>

					{/* Faculty Contact Cards */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
						{/* HOD */}
						<motion.div
							whileHover={{ y: -10, scale: 1.02 }}
							className="glass p-6 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300"
						>
							<div className="text-center">
								<div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
									<i className="fas fa-user-tie text-white text-xl"></i>
								</div>
								<h3 className="text-xl font-bold text-white mb-2">Dr. Yatindra Gaurav</h3>
								<p className="text-purple-400 font-semibold mb-3">Head of Department</p>
								<div className="text-gray-300 space-y-2">
									<p><i className="fas fa-envelope mr-2 text-purple-400"></i>hod.ece@iert.ac.in</p>
									<p><i className="fas fa-phone mr-2 text-purple-400"></i>+91 532 258 0002</p>
									<p><i className="fas fa-map-marker-alt mr-2 text-purple-400"></i>ECE Block, Room 101</p>
								</div>
							</div>
						</motion.div>

						{/* TPO */}
						<motion.div
							whileHover={{ y: -10, scale: 1.02 }}
							className="glass p-6 rounded-2xl border border-white/10 hover:border-green-500/30 transition-all duration-300"
						>
							<div className="text-center">
								<div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
									<i className="fas fa-briefcase text-white text-xl"></i>
								</div>
								<h3 className="text-xl font-bold text-white mb-2">Ms. Alka Verma</h3>
								<p className="text-green-400 font-semibold mb-3">Training & Placement Officer</p>
								<div className="text-gray-300 space-y-2">
									<p><i className="fas fa-envelope mr-2 text-green-400"></i>tpo@iert.ac.in</p>
									<p><i className="fas fa-phone mr-2 text-green-400"></i>+91 532 258 0003</p>
									<p><i className="fas fa-map-marker-alt mr-2 text-green-400"></i>TPO Office, Admin Block</p>
								</div>
							</div>
						</motion.div>

						{/* Academic Office */}
						<motion.div
							whileHover={{ y: -10, scale: 1.02 }}
							className="glass p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300"
						>
							<div className="text-center">
								<div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
									<i className="fas fa-graduation-cap text-white text-xl"></i>
								</div>
								<h3 className="text-xl font-bold text-white mb-2">Academic Office</h3>
								<p className="text-blue-400 font-semibold mb-3">General Inquiries</p>
								<div className="text-gray-300 space-y-2">
									<p><i className="fas fa-envelope mr-2 text-blue-400"></i>academics@iert.ac.in</p>
									<p><i className="fas fa-phone mr-2 text-blue-400"></i>+91 532 258 0000</p>
									<p><i className="fas fa-clock mr-2 text-blue-400"></i>Mon-Fri: 9:00 AM - 5:00 PM</p>
								</div>
							</div>
						</motion.div>
					</div>

					{/* Main Content Grid */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
						{/* Contact Form */}
						<motion.div
							initial={{ opacity: 0, x: -50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.7, duration: 0.8 }}
							className="glass p-8 rounded-3xl border border-white/10"
						>
							<h2 className="text-3xl font-bold text-white mb-8 text-center">
								<i className="fas fa-paper-plane mr-3 text-purple-400"></i>
								Send Message
							</h2>

							<form onSubmit={handleSubmit} className="space-y-6">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div>
										<label className="block text-gray-300 text-sm font-medium mb-3">Full Name</label>
										<input
											type="text"
											name="name"
											value={formData.name}
											onChange={handleInputChange}
											required
											className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
											placeholder="Enter your full name"
										/>
									</div>
									<div>
										<label className="block text-gray-300 text-sm font-medium mb-3">Email Address</label>
										<input
											type="email"
											name="email"
											value={formData.email}
											onChange={handleInputChange}
											required
											className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
											placeholder="your.email@example.com"
										/>
									</div>
								</div>

								<div>
									<label className="block text-gray-300 text-sm font-medium mb-3">Subject</label>
									<input
										type="text"
										name="subject"
										value={formData.subject}
										onChange={handleInputChange}
										required
										className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
										placeholder="What's this about?"
									/>
								</div>

								<div>
									<label className="block text-gray-300 text-sm font-medium mb-3">Message</label>
									<textarea
										name="message"
										value={formData.message}
										onChange={handleInputChange}
										required
										rows="6"
										className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none"
										placeholder="Tell us more about your inquiry..."
									></textarea>
								</div>

								<motion.button
									type="submit"
									disabled={isSubmitting}
									className="w-full btn-primary py-4 text-xl font-semibold rounded-xl"
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
								>
									{isSubmitting ? (
										<div className="flex items-center justify-center">
											<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
											Sending Message...
										</div>
									) : (
										<>
											<i className="fas fa-paper-plane mr-3"></i>
											Send Message
										</>
									)}
								</motion.button>
							</form>
						</motion.div>

						{/* Additional Information */}
						<motion.div
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.8, duration: 0.8 }}
							className="space-y-8"
						>
							{/* Student Affairs */}
							<div className="glass p-6 rounded-2xl border border-white/10">
								<h3 className="text-xl font-bold text-white mb-4 text-center">
									<i className="fas fa-users mr-2 text-pink-400"></i>
									Student Affairs
								</h3>
								<div className="text-center">
									<p className="text-gray-300 mb-2"><i className="fas fa-phone mr-2 text-pink-400"></i>+91 532 258 0001</p>
									<p className="text-gray-300 mb-2"><i className="fas fa-envelope mr-2 text-pink-400"></i>students@iert.ac.in</p>
									<p className="text-gray-300"><i className="fas fa-map-marker-alt mr-2 text-pink-400"></i>Admin Block, Room 205</p>
								</div>
							</div>

							{/* Batch Representatives */}
							<div className="glass p-6 rounded-2xl border border-white/10">
								<h3 className="text-xl font-bold text-white mb-4 text-center">
									<i className="fas fa-graduation-cap mr-2 text-purple-400"></i>
									Batch Representatives
								</h3>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<div className="text-center p-4 bg-white/5 rounded-xl">
										<div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
											<i className="fas fa-user-tie text-white"></i>
										</div>
										<h4 className="text-white font-medium">Class Representative</h4>
										<p className="text-gray-300 text-sm">cr.ece2022@iert.ac.in</p>
									</div>
									<div className="text-center p-4 bg-white/5 rounded-xl">
										<div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl flex items-center justify-center">
											<i className="fas fa-calendar-alt text-white"></i>
										</div>
										<h4 className="text-white font-medium">Event Coordinator</h4>
										<p className="text-gray-300 text-sm">events.ece2022@iert.ac.in</p>
									</div>
								</div>
							</div>

							{/* Social Media */}
							<div className="glass p-6 rounded-2xl border border-white/10">
								<h3 className="text-xl font-bold text-white mb-4 text-center">
									<i className="fas fa-share-alt mr-2 text-purple-400"></i>
									Follow Us
								</h3>
								<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
									<motion.a
										href="mailto:ece2022@iert.ac.in"
										className="flex flex-col items-center p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
										whileHover={{ scale: 1.05, y: -2 }}
										whileTap={{ scale: 0.95 }}
									>
										<div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center mb-2">
											<i className="fas fa-envelope text-white"></i>
										</div>
										<span className="text-gray-300 text-xs">Email</span>
									</motion.a>
									<motion.a
										href="https://www.linkedin.com/school/iert-prayagraj"
										target="_blank"
										rel="noopener noreferrer"
										className="flex flex-col items-center p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
										whileHover={{ scale: 1.05, y: -2 }}
										whileTap={{ scale: 0.95 }}
									>
										<div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-2">
											<i className="fab fa-linkedin text-white"></i>
										</div>
										<span className="text-gray-300 text-xs">LinkedIn</span>
									</motion.a>
									<motion.a
										href="https://www.instagram.com/iert_official"
										target="_blank"
										rel="noopener noreferrer"
										className="flex flex-col items-center p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
										whileHover={{ scale: 1.05, y: -2 }}
										whileTap={{ scale: 0.95 }}
									>
										<div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mb-2">
											<i className="fab fa-instagram text-white"></i>
										</div>
										<span className="text-gray-300 text-xs">Instagram</span>
									</motion.a>
									<motion.a
										href="https://www.facebook.com/iert.prayagraj"
										target="_blank"
										rel="noopener noreferrer"
										className="flex flex-col items-center p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
										whileHover={{ scale: 1.05, y: -2 }}
										whileTap={{ scale: 0.95 }}
									>
										<div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-2">
											<i className="fab fa-facebook text-white"></i>
										</div>
										<span className="text-gray-300 text-xs">Facebook</span>
									</motion.a>
								</div>
							</div>
						</motion.div>
					</div>

					{/* Map Section */}
					<motion.div
						initial={{ opacity: 0, y: 50 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.9, duration: 0.8 }}
						className="glass p-8 rounded-3xl border border-white/10"
					>
						<h2 className="text-3xl font-bold text-white mb-8 text-center">
							<i className="fas fa-map-marker-alt mr-3 text-purple-400"></i>
							Find Us
						</h2>
						<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
							<div>
								<h3 className="text-xl font-bold text-white mb-4">Institute of Engineering & Rural Technology</h3>
								<div className="text-gray-300 space-y-3">
									<p><i className="fas fa-map-marker-alt mr-3 text-purple-400"></i>Prayagraj, Uttar Pradesh 211002, India</p>
									<p><i className="fas fa-phone mr-3 text-purple-400"></i>+91 532 258 0000</p>
									<p><i className="fas fa-envelope mr-3 text-purple-400"></i>info@iert.ac.in</p>
									<p><i className="fas fa-clock mr-3 text-purple-400"></i>Monday - Friday: 9:00 AM - 5:00 PM</p>
								</div>
								<motion.a
									href="https://maps.google.com/?q=IERT+Prayagraj"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-block mt-6 btn-secondary px-6 py-3 rounded-xl"
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									<i className="fas fa-map-marker-alt mr-2"></i>
									View on Google Maps
								</motion.a>
							</div>
							<div className="bg-white/10 rounded-2xl p-4 h-64 flex items-center justify-center">
								<div className="text-center">
									<i className="fas fa-map text-4xl text-gray-400 mb-4"></i>
									<p className="text-gray-300">Interactive Map</p>
									<p className="text-gray-400 text-sm">Click "View on Google Maps" to see our location</p>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</motion.section>
		</div>
	);
};

export default Contact;
