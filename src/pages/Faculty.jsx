import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import FacultyCard from "../components/FacultyCard";
import ParticlesBackground from "../components/ParticlesBackground";

const faculty = [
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
    designation: "Asst. Professor, Electronics Department",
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
    designation: "Ex. Associate Professor, Computer Science Department",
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
    designation: "Asst. Professor, Manegement Department",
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
    designation: "Asst. Professor, Manegement Department",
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
    designation: "Asst. Professor, Machanical Department",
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

const Faculty = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDesignation, setFilterDesignation] = useState("all");

  const filteredFaculty = faculty.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDesignation = filterDesignation === "all" || member.designation === filterDesignation;
    return matchesSearch && matchesDesignation;
  });

  const designationOptions = [
    { value: "all", label: "All Faculty", icon: "👨‍🏫" },
    { value: "Head of Department", label: "Head of Department", icon: "👨‍💼" },
    { value: "Associate Professor", label: "Associate Professor", icon: "👩‍🏫" },
    { value: "Assistant Professor", label: "Assistant Professor", icon: "👨‍🎓" },
  ];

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
            Meet Our
          </span>
          <br />
          <span className="text-yellow-300">
            Educators
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Discover the dedicated educators who shape the future of ECE 2022-26. Their expertise and guidance light our path to success.
        </motion.p>
      </motion.section>

      {/* Search and Filter Section */}
      <motion.section
        className="py-8 px-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="glass p-4 rounded-2xl mb-6">
            <div className="flex flex-col sm:flex-row gap-3 items-center">
              {/* Search Input with Magnifying Glass */}
              <div className="flex-1 w-full relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-search text-gray-400"></i>
                </div>
                <input
                  type="text"
                  placeholder="Search faculty by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Filter Dropdown */}
              <div className="w-full sm:w-auto">
                <select
                  value={filterDesignation}
                  onChange={(e) => setFilterDesignation(e.target.value)}
                  className="w-full sm:w-auto px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                >
                  {designationOptions.map((option) => (
                    <option key={option.value} value={option.value} className="bg-gray-800 text-white">
                      {option.icon} {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <motion.p
              className="text-gray-300 text-center mt-3 text-sm"
              key={`${searchTerm}-${filterDesignation}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              Showing {filteredFaculty.length} of {faculty.length} faculty members
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Faculty Grid */}
      <motion.section
        className="py-8 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6"
            layout
          >
            {filteredFaculty.map((member, index) => (
              <motion.div
                key={member.name}
                layout
                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.8 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.05,
                  ease: "easeOut"
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <FacultyCard {...member} />
              </motion.div>
            ))}
          </motion.div>

          {filteredFaculty.length === 0 && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-white mb-2">No faculty found</h3>
              <p className="text-gray-300">Try adjusting your search criteria</p>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Simple Footer */}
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

export default Faculty;