import React from "react";
import Navbar from "../components/Navbar";

const Footprints = () => {
  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen bg-gradient-to-b from-white to-gray-50 px-6">

        {/* Page Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Footprints 👣</h1>
          <p className="text-lg text-gray-600 mt-3">
            This page is a tribute to the creators, contributors & resources for ECE 2022–26.
          </p>
        </div>

        {/* Creator Card */}
        <div className="max-w-xl mx-auto bg-white shadow-xl rounded-xl p-6 text-center">
          <img
            src="/admin/yuvi.jpg"
            alt="Yuvraj Singh"
            className="w-28 h-28 mx-auto mb-3 rounded-full border-4 border-purple-500 object-cover"
          />
          <h2 className="text-2xl font-semibold text-gray-800">Yuvraj Singh</h2>
          <p className="text-sm text-purple-600">Developer • ECE 2022–26</p>
          <p className="text-sm italic text-gray-600 mt-2">
            "This website is my gift to the batch, a memory vault coded with emotion."
          </p>

          <div className="flex justify-center gap-6 mt-4 text-xl text-gray-600">
            <a href="mailto:yuvrajmail9044@gmail.com" target="_blank" rel="noreferrer">
              <i className="fas fa-envelope hover:text-red-500" title="Email"></i>
            </a>
            <a href="https://linkedin.com/in/yuvrajsingh001" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin hover:text-blue-600" title="LinkedIn"></i>
            </a>
            <a href="https://instagram.com/yuvra_jsingh" target="_blank" rel="noreferrer">
              <i className="fab fa-instagram hover:text-pink-500" title="Instagram"></i>
            </a>
          </div>
        </div>

        {/* Footer Section */}
        <footer className="bg-gray-100 text-gray-900  mt-24 px-6 pt-12 pb-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-sm">
            {/* Contact Section */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Contact</h3>
              <p className="text-gray-600">
                <strong>Institute of Engineering and Rural Technology Allahabad</strong><br />
                26, Chatham Lines, Prayagraj, Allahabad (U.P.) – 211002
              </p>
              <p className="mt-2 text-gray-800">📞 +91 532 254 4810</p>
              <p className="mt-2 text-gray-800"> ✉   mailedd@iert.ac.in</p>
            </div>

            {/* External Portals */}
            <div>
              <h3 className="text-lg font-semibold mb-3">External Portals</h3>
              <ul className="space-y-1">
                <li><a href="https://www.iert.ac.in" className="hover:text-purple-600">IERT, Allahabad</a></li>
                <li><a href="https://www.iert.ac.in" className="hover:text-purple-600">Alumni Portal (EDD) </a></li>
                <li><a href="https://aktu.ac.in" className="hover:text-purple-600">AKTU, Lucknow</a></li>
                <li><a href="https://aicte-india.org" className="hover:text-purple-600">AICTE, New Delhi</a></li>
                <li><a href="https://www.education.gov.in" className="hover:text-purple-600">Ministry Of Education</a></li>
                <li><a href="https://pminternship.mca.gov.in" className="hover:text-purple-600">PM Internship Portal</a></li>
                <li><a href="https://internship.aicte-india.org" className="hover:text-purple-600">National Internship Portal</a></li>
                <li><a href="https://www.india.gov.in" className="hover:text-purple-600">National Portal Of India</a></li>
                <li><a href="https://up.gov.in" className="hover:text-purple-600">Gov. Of Uttar Pradesh</a></li>
              </ul>
            </div>

            {/* Academic Resources */}
            <div>
              <h3 className="text-lg font-semibold mb-3"> Academic Resources</h3>
              <ul className="space-y-1">
                <li><a href="#" target="_blank" className="block px-4 py-2 bg-purple-100 rounded-xl shadow hover:scale-105 transition">
                  📘 First Year Documents
                </a></li>
                <li><a href="#" target="_blank" className="block px-4 py-2 bg-pink-100 rounded-xl shadow hover:scale-105 transition">
                  📗 Second Year Documents
                </a></li>
                <li><a href="#" target="_blank" className="block px-4 py-2 bg-indigo-100 rounded-xl shadow hover:scale-105 transition">
                  📙 Third Year Documents
                </a></li>
                <li><a href="#" target="_blank" className="block px-4 py-2 bg-yellow-100 rounded-xl shadow hover:scale-105 transition">
                  📕 Fourth Year Documents
                </a></li>
              </ul>
            </div>

            {/* Feedback Form */}
            <div>
              <h3 className="text-lg font-semibold mb-3">💬 Share Feedback</h3>
              <form action="https://formspree.io/f/mwkgrjwl" method="POST" className="space-y-4 text-left text-sm">
                <div>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Your Message"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-md transition"
                >
                  Send Feedback
                </button>
              </form>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex justify-center gap-6 text-gray-900 text-2xl">
            <a href="https://youtube.com" target="_blank" title="YouTube"><i className="fab fa-youtube text-red-600"></i></a>
            <a href="https://linkedin.com" target="_blank" title="LinkedIn"><i className="fab fa-linkedin text-blue-600"></i></a>
            <a href="https://twitter.com/iert_prayagraj" target="_blank" title="Twitter"><i className="fab fa-twitter text-blue-600"></i></a>
            <a href="https://facebook.com" target="_blank" title="Facebook"><i className="fab fa-facebook text-blue-600"></i></a>
            <a href="https://instagram.com/iert_officials" target="_blank" title="Instagram"><i className="fab fa-instagram text-red-600"></i></a>

          </div>

          {/* Bottom Line */}
          <div className="py-4 bg-gray-100 text-center text-sm text-gray-600 text-xs border-t">
            © IERT Electronics Department Batch 2022–26 · All rights reserved. Signed off on DD/MM/YYYY <br />
            Designed & Developed with ❤ by{" "}
            <a
              href="https://linkedin.com/in/yuvrajsingh001"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-500"
            >
              Yuvraj
            </a>
          </div>
        </footer>

      </div>
    </>
  );
};

export default Footprints;
