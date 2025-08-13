import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import FacultyCard from "../components/FacultyCard";
import Navbar from "../components/Navbar";

const faculties = [
  {
    name: "Dr. Yatindra Gaurav",
    designation: "Head of Department",
    photo: "/faculty/2.jpg", 
    email: "ygaurav2000@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/yatindra.gaurav",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9532337374",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Electronics Engg.", session: "2nd Sem, 2022" },
    ],
  },
  {
    name: "Dr. Alka Verma",
    designation: "Asst. Professor, Electronics Department",
    photo: "/faculty/1.jpg", 
    email: "alkapra25@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/profile.php?id=100054193838509",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9473845198",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Digital System Design", session: "3rd Sem, 2023" },
      { name: "Communication Engg.", session: "4th Sem, 2023" },
    ],
  },
  {
    name: "Dr. C. P. Singh",
    designation: "Assistant Professor, Electronics Department",
    photo: "/faculty/3.jpg", 
    //email: "xxx@iert.ac.in",
    linkedin: "https://www.linkedin.com/in/c-p-singh-487b3544/",
    facebook: "https://www.facebook.com/cpsingh66",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9415637765",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Digital Comm. Lab", session: "6th Sem, 2025" },
    ],
  },
  {
    name: "Dr. Ayushi Tiwari",
    designation: "Ex. Assistant Professor, Electronics Department",
    photo: "/faculty/4.jpg", 
    email: "aayushitiwarieee@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/aashi.tiwari.98",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9454058239",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Signal & Systems", session: "4th Sem, 2023" },
    ],
  },
  
  {
    name: "Mr. Pushpendra Kumar Gupta",
    designation: "Ex. Assistant Professor, Electronics Department",
    photo: "/faculty/5.jpg", 
    email: "pushpendranit30@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 8960419724",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Mini Project", session: "3rd Sem, 2023" },
    ],
  },
  {
    name: "Mr. Sunil Kumar Tripathi",
    designation: "Ex. Assistant Professor, Electronics Department",
    photo: "/faculty/6.jpg", 
    //email: "xxx@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9695885963",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Network Analysis & Synthesis", session: "3rd Sem, 2023" },
    ],
  },
  {
    name: "Ankita Kar",
    designation: "Guest Faculty, Electronics Department",
    photo: "/faculty/7.jpg", 
    email: "ankitakar16@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/erankita.kar",
    instagram: "https://instagram.com/erankita.kar",
    phone: "+91 9450591797",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Electonic Devices", session: "4th Sem, 2023" },
      { name: "Digital Signal Processing", session: "5th Sem, 2024" },
      { name: "Data Comm. Network", session: "6th Sem, 2025" },
    ],
  },
  {
    name: "Kumar Gaurav Singh",
    designation: "Guest Faculty, Electronics Department",
    photo: "/faculty/8.jpg", 
    email: "gauravsingh7788@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 7318439063",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Analog Circuit", session: "4th Sem, 2023" },
      { name: "VLSI Design", session: "5th Sem, 2024" },
      { name: "Quality Control & Relibility", session: "6th Sem, 2025" },
    ],
  },
  {
    name: "Nevedita Kar",
    designation: "Guest Faculty, Electronics Department",
    photo: "/faculty/9.jpg", 
    email: "nivedita0113@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/ernivedita.kar",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9450591795",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Microprosessor & MiroController ", session: "5th Sem, 2024" },
      { name: "Control System", session: "6th Sem, 2025" },
    ],
  },
  {
    name: "Sanjiv Kumar Gupta",
    designation:  "Asst. Professor, Electronics Department",
    photo: "/faculty/10.jpg",
    email: "xxx@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 7982752550",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Machanical Workshop", session: "2nd Sem, 2023" },
    ],
  },
  {
    name: "Mr. Anand Kumar Tripathi",
    designation: "Assistant Professor, Applied Sciences",
    photo: "/faculty/11.jpg", 
    email: "anandtripathi@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/anand.tripathi.969300",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9454945463",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Engg. Physics", session: "1st Sem, 2022" },
    ],
  },
  {
    name: "Mr. Ganga Yadav",
    designation: "Assistant Professor, Applied Sciences",
    photo: "/faculty/12.jpg", // 
    email: "aumathganga@gmail.com",
    linkedin: "https://linkedin.com/in/ganga-yadav-24374567",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9670690228",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Engg. Maths-I", session: "1st Sem, 2022" },
      { name: "Engg. Maths-II", session: "2nd Sem, 2023" },
      { name: "Engg. Maths-IV", session: "3rd Sem, 2023" },
    ],
  },
  {
    name: "Dr. Amit Tiwari",
    designation: "Asst. Professor Cum HOD, Electrical Department",
    photo: "/faculty/13.jpg",
    email: "amittiwari@iert.ac.in ",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/amit.tiwari.77920",
    //instagram: "https://instagram.com/sample",
    phone: "+91 7905081280",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Basics of Elctrical Engg.", session: "1st Sem, 2022" },
    ],
  },
  {
    name: "Dr. Shrikant Tiwari",
    designation:  "Ex. Associate Professor, Computer Science Department",
    photo: "/faculty/14.jpg",
    email: "shrikant@iert.ac.in",
    linkedin: "https://www.linkedin.com/in/shrikanttiwari15",
    facebook: "https://www.facebook.com/Shrikanttiwari15",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9424240083",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Programming for Problem Solving", session: "1st Sem, 2022" },
    ],
  },
  {
    name: "Divya Gupta",
    designation: "Asst Professor, Computer Science Department",
    photo: "/faculty/15.jpg",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    email: "guptadivya28@gmail.com",
    phone: "+91 7991635915",
    quote: "Transforming codes into careers.",
    subjects: [
      { name: "Data Structure & Algorithm", session: "4th Sem, 2024" },
    ],
  },
  {
    name: "Dr. Ashok Kumar Tripathi",
    designation: "Asst. Professor, Computer Science Department",
    photo: "/faculty/16.jpg", 
    email: "ashu_jhansi@rediffmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 8840950736",
    quote: "Transforming codes into careers.",
    subjects: [
      { name: "Python", session: "4th Sem, 2024" },
    ],
  },
  {
    name: "*Richa Singh",
    designation: "Asst. Professor, Computer Science Department",
    photo: "/faculty/17.jpg", 
    //email: "xx@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    //phone: "+91 0000000000",
    quote: "Transforming codes into careers.",
    subjects: [
      { name: "Cyber Security", session: "3rd Sem, 2023" },
    ],
  },
  {
    name: "Rupali Mishra",
    designation: "Asst. Professor, Applied Sciences",
    photo: "/faculty/18.jpg", 
    email: "rplmisra@gmail.com",
    linkedin: "https://linkedin.com/in/rupali-mishra-76057479",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 7985580369",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Engineering Chemistry", session: "2nd Sem, 2023" },
    ],
  },
    {
    name: "*Mr. Narayan",
    designation: "Asst. Professor, Civil Department",
    photo: "/faculty/19.jpg",
    //email: "xxx@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    //phone: "+91 0000000000",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Environment & Ecology", session: "1st Sem, 2022" },
    ],
  },
    {
    name: "*Dhruv Kant Rahi",
    designation: "Asst. Professor, Machanical Department",
    photo: "/faculty/20.jpg", 
    email: "rahi@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/dhruvkant.rahi",
    //instagram: "https://instagram.com/sample",
    //phone: "+91 0000000000",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Engineering Drawing", session: "2nd Sem, 2023" },
    ],
  },
  {
    name: "Vivek Tripathi",
    designation: "Asst. Professor, Machanical Department",
    photo: "/faculty/21.jpg", 
    email: "vivektripathi@iert.ac.in",
    linkedin: "https://www.linkedin.com/in/vivek-tripathi-72309373/",
    facebook: "https://www.facebook.com/vivek.tripathi.98031",
    instagram: "https://instagram.com/_leagueofshadows",
    phone: "+91 9424975415",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Machanics", session: "2nd Sem, 2023" },
    ],
  },
  {
    name: "Dr. Vidya Kant Shukla",
    designation: "Asst. Professor, Manegement Department",
    photo: "/faculty/22.jpg",
    email: "kathasamrat@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9839273333",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Soft Skills", session: "2nd Sem, 2023" },
      { name: "Technical Communication", session: "3rd Sem, 2023" },
    ],
  },
  {
    name: "Preeti Singh",
    designation:  "Asst. Professor, Manegement Department",
    photo: "/faculty/23.jpg", 
    email: "preeti@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/preeti.singh.729560",
    //instagram: "https://instagram.com/sample",
    phone: "+91 8887564510",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Constitution of India", session: "5th Sem, 2024" },
    ],
  },
  {
    name: "Rishi Raj",
    designation:  "Asst. Professor, Manegement Department",
    photo: "/faculty/24.jpg",
    email: "aldsri@yahoo.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 7651831783",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Universal Human Values", session: "3rd Sem, 2024" },
      { name: "Indian Tradition and Knowledge", session: "6th Sem, 2025" },
    ],
  },
  {
    name: "*Anas Ahmad Siddiqui",
    designation:  "Asst. Professor, Machanical Department",
    photo: "/faculty/25.jpg",
    email: "anas091991@gmail.com",
    linkedin: "https://www.linkedin.com/in/anas-ahmad-siddiqui-89395373",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    //phone: "+91 0000000000",
    quote: "Transforming circuits into careers.",
    subjects: [
      { name: "Machanical Workshop", session: "2nd Sem, 2023" },
    ],
  },

  // ...more
];

const managementStaff = [
  {
    name: "Dr. Vimal Mishra",
    designation: "Director, IERT",
    photo: "/faculty/mgmt1.jpg",
    email: "director@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/vimal.mishra.7330",
    instagram: "https://instagram.com/director_iert",
    phone: "+91 9415457592",
    quote: "Leadership with vision and integrity.",
    subjects: [],
  },
  {
    name: "Dr. Sanjay Kumar Shukla",
    designation: "Cheif Proctor, IERT",
    photo: "/faculty/mgmt2.jpg",
    email: "sanjaiiert@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/profile.php?id=100009019345735",
    instagram: "https://instagram.com/shukla.sanjai",
    phone: "+91 9919813706",
    quote: "Keeping the system running seamlessly.",
    subjects: [],
  },
  {
    name: "Mr. Mahesh Chandra Mishra",
    designation: "Dy. Registrar, IERT EDD",
    photo: "/faculty/mgmt3.jpg",
    email: "registrar@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/profile.php?id=100015683709360",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9956640825",
    quote: "Keeping the system running seamlessly.",
    subjects: [],
  },
  {
    name: "Mr. Balwant Kumar Pandey",
    designation: "Proctor",
    photo: "/faculty/mgmt4.jpg",
    email: "bpandey@iert.ac.in",
    linkedin: "https://www.linkedin.com/in/balwant-pandey-443a023b/",
    facebook: "https://www.facebook.com/balwant.pandey.50",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9793314566",
    quote: "Hey!",
    subjects: [],
  },
  {
    name: "Mr. Yadav Krishna Kumar Rajnath",
    designation: "Traning & Placement Officer",
    photo: "/faculty/tpo1.jpg",
    email: "tpo@iert.ac.in",
    linkedin: "https://www.linkedin.com/in/dr-yadav-krishna-kumar-rajnath-74a073241/",
    //facebook: "https://www.facebook.com/",
    //instagram: "https://instagram.com/sample",
    phone: "+91 7905498274",
    quote: "Hey!",
    subjects: [],
  },
  {
    name: "*Mr. Virendra Kumar Verma",
    designation: "Examination Department",
    photo: "/faculty/mgmt5.jpg",
    //email: "xxx@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/virendrakumar.verma.12",
    //instagram: "https://instagram.com/sample",
    //phone: "+91 0000000000",
    quote: "Hey!",
    subjects: [],
  },
  {
    name: "Mr. Indu Bhushan Dubey",
    designation: "Warden, Ayodhya Boys Hostel",
    photo: "/faculty/mgmt6.jpg",
    email: "ibd@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/indubhushan.dubey.3",
    instagram: "https://instagram.com/indu_bhushan_dubey",
    phone: "+91 8004801924",
    quote: "Hey!",
    subjects: [],
  },
  {
    name: "*Mrs. Arti Mojumdar",
    designation: "Wardern, Girls Hostel",
    photo: "/faculty/mgmt7.jpg",
    //email: "xxx@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    facebook: "https://www.facebook.com/arti.mojumdar.9",
    instagram: "https://www.instagram.com/artimojumdar/",
    //phone: "+91 0000000000",
    quote: "Hey!",
    subjects: [],
  },
  {
    name: "Mrs. Shashank",
    designation: "Computer Asst., EDD IERT",
    photo: "/faculty/mgmt8.jpg",
    email: "shashank9598@gmail.com",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    phone: "+91 9598300612",
    quote: "Hey!",
    subjects: [],
  },
  {
    name: "Pawan",
    designation: "Peon, EDD IERT",
    photo: "/faculty/mgmt9.jpg",
    //email: "xxx@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    //phone: "+91 0000000000",
    quote: "Hey!",
    subjects: [],
  },
  {
    name: "Bharat",
    designation: "Peon, EDD IERT",
    photo: "/faculty/notavilable.jpg",
    //email: "xxx@iert.ac.in",
    //linkedin: "https://linkedin.com/in/sampleprofile",
    //facebook: "https://facebook.com/sample",
    //instagram: "https://instagram.com/sample",
    //phone: "+91 0000000000",
    quote: "Hey!",
    subjects: [],
  },

];

const Faculties = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <>
      <Navbar /> {/* ✅ navbar at top */}
      <section id="faculties" className="pt-24 min-h-screen bg-gray-50 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-8">
          Guiding Lights: Our Faculty 👨‍🏫
        </h1>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {faculties.map((faculty, index) => (
            <FacultyCard key={index} {...faculty} />
          ))}
        </div>
      </section>

      {/* Management & Staff Section */}
      <section className="pt-40 min-h-screen bg-white px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-10">
          Management & Support Staff 🏛
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {managementStaff.map((staff, index) => (
            <FacultyCard key={`staff-${index}`} {...staff} />
          ))}
        </div>
      </section>

      <section className="pt-24 min-h-[10vh] bg-white px-6"></section>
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
    </>
  );
};

export default Faculties;