
import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import StudentCard from "../components/StudentCard";
import ParticlesBackground from "../components/ParticlesBackground";

const students = [
  {
    name: "Adarsh",
    photo: "/students/Re1.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Mo. Fharan Khan",
    photo: "/students/Re2.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Rishikesh Pandey",
    photo: "/students/Re3.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shivam Pandey",
    photo: "/students/Bc1.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
    badge: "↘️", // Branch Change IN
  },
  {
    name: "Abdul Rahman Maqsood",
    photo: "/students/1.jpg",
    email: "am8484467@gmail.com",
    phone: "+91 9473630937",
    quote: "Hello World",
  },
  {
    name: "Abhay Mishra",
    photo: "/students/2.jpg",
    email: "abhaykumarmishra540@gmail.com",
    instagram: "https://instagram.com/abhay_mishra_12",
    linkedin: "https://linkedin.com/in/abhay-kumar-mishra-8b4573258",
    phone: "+91 7705098626",
    quote: "Hello World.",
  },
  {
    name: "Abhishek Jaiswal",
    photo: "/students/3.jpg",
    email: "amanjaiswal69609@gmail.com",
    instagram: "https://instagram.com/jaiswal_abhishek_aj",
    linkedin: "https://linkedin.com/in/abhishek-jaiswal-999632259",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Abhishek Mishra",
    photo: "/students/4.jpg",
    email: "mishraabhishek9490@gmail.com",
    instagram: "https://instagram.com/_mishraabhishek_94",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Abhishek Uttam",
    photo: "/students/5.jpg",
    email: "abhishek04bi@gmail.com",
    instagram: "https://instagram.com/abhishek_uttam_",
    linkedin: "https://linkedin.com/in/abhishek-uttam-938727258",
    phone: "+91 8081979745",
    quote: "Hello World.",
  },
  {
    name: "Aditi Srivastava",
    photo: "/students/6.jpg",
    email: "aditisrivastava1sept@gmail.com",
    instagram: "https://instagram.com/aditi_s0109",
    linkedin: "https://linkedin.com/in/aditi-srivastava-007259264",
    phone: "+91 9455041457",
    quote: "Hello World.",
    badge: "↖️", // Branch Change OUT
  },
  {
    name: "Aditya Kumar Verma",
    photo: "/students/7.jpg",
    email: "adityavermakumar9956@gmail.com",
    instagram: "https://instagram.com/adi._.kumar",
    phone: "+91 0000",
    quote: "Hello World.",
  },
  {
    name: "Akanksha Mishra",
    photo: "/students/8.jpg",
    email: "akanksha1510mishra@gmail.com",
    instagram: "https://instagram.com/akanksha.mishra_15",
    linkedin: "https://linkedin.com/in/akanksha-mishra0015",
    phone: "+91 9621603595",
    quote: "Hello World.",
  },
  {
    name: "Anant Joshi",
    photo: "/students/9.jpg",
    email: "anantjoshi9044@gmail.com",
    instagram: "https://instagram.com/its_blink_anant",
    linkedin: "https://linkedin.com/in/anantjoshi9651",
    phone: "+91 9044281282",
    quote: "Hello World.",
  },
  {
    name: "Anant Vikram Singh",
    photo: "/students/10.jpg",
    email: "anantvikramsingh401@gmail.com",
    instagram: "https://instagram.com/anant_vikram_singh_dada",
    linkedin: "https://linkedin.com/in/anant-vikram-singh-4a864526b",
    phone: "+91 8318549577",
    quote: "Hello World.",
  },
  {
    name: "Anchal Verma",
    photo: "/students/11.jpg",
    email: "anchalve2003@gmail.com",
    instagram: "https://instagram.com/anchalverma7530",
    linkedin: "https://linkedin.com/in/anchal-verma-41310b258",
    phone: "+91 904468751",
    quote: "Hello World.",
  },
  {
    name: "Ansh Pandey",
    photo: "/students/12.jpg",
    email: "anshpandey038@gmail.com",
    instagram: "https://instagram.com/_ansh_pandey_",
    phone: "+91 7317462588",
    quote: "Hello World.",
  },
  {
    name: "Anubhav Singh",
    photo: "/students/13.jpg",
    email: "as9183181@gmail.com",
    phone: "+91 7617462588",
    quote: "Hello World.",
  },
  {
    name: "Anuj Yadav",
    photo: "/students/14.jpg",
    email: "anujyadav35321@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Anurag Visvakarma",
    photo: "/students/15.jpg",
    email: "vishwkarmaanurag118@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Aryan Yadav",
    photo: "/students/16.jpg",
    email: "aryanyadavak011@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Ashutosh Kumar Rai",
    photo: "/students/18.jpg",
    email: "ashutoshkumarrai759@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Avinash Srivastava",
    photo: "/students/19.jpg",
    email: "avinashsri2003@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Ayush Yadav",
    photo: "/students/20.jpg",
    email: "ayushyadavballiy@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Ayush Mishra",
    photo: "/students/21.jpg",
    email: "ayushmishra211019@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Ayush Patel",
    photo: "/students/22.jpg",
    email: "ayushpatel2445@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
    badge: "❌", // Left or YB
  },
  {
    name: "Ayushi Chauhan",
    photo: "/students/23.jpg",
    email: "ayushic390@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Ayushi Singh",
    photo: "/students/24.jpg",
    email: "ayushisinghr.2004@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Ayushi Tiwari",
    photo: "/students/25.jpg",
    email: "ayushiw9555@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Ayushman Singh Rajpoot",
    photo: "/students/26.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Chandrabhanu Yadav",
    photo: "/students/27.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Devyanshu Singh",
    photo: "/students/28.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Diwakar Yadav",
    photo: "/students/29.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    phone: "+91 1000000100",
    quote: "Hello World.",
    badge: "❌", // Left or YB
  },
  {
    name: "Harsh Shahu",
    photo: "/students/30.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Hello World.",
  },
  {
    name: "Harshit Srivastava",
    photo: "/students/31.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Krishna Kumar Yadav",
    photo: "/students/32.jpg",
    email: "krishnakumaryadav8112544213@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Kunwar Raghvendra Singh",
    photo: "/students/33.jpg",
    email: "raghvendrasinghxia@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Mohd Zeeshan Khan",
    photo: "/students/34.jpg",
    email: "khanzeeshan7676@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Muskan Soni",
    photo: "/students/35.jpg",
    email: "muskan200804@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Nistha Mishra",
    photo: "/students/36.jpg",
    email: "nisthamishra1710@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Ojasvita",
    photo: "/students/37.jpg",
    email: "ojasvita3009@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Prajanma Srivastava",
    photo: "/students/38.jpg",
    email: "prajanmasrivastava@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Priyanshu Kumar Dubey",
    photo: "/students/39.jpg",
    email: "priyanshukumardubey6@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Purnima Srivastava",
    photo: "/students/40.jpg",
    email: "srivastavpurnima123@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Rachit Dubey",
    photo: "/students/41.jpg",
    email: "rachitdubey37@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Raghvendra Pratap",
    photo: "/students/42.jpg",
    email: "up64763@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Rishabh Chaubey",
    photo: "/students/43.jpg",
    email: "rishabhchaubey71@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Ritesh Rai",
    photo: "/students/44.jpg",
    email: "rriteshsingh12@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Sajid Ali",
    photo: "/students/45.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
    badge: "❌", // Left or YB
  },
  {
    name: "Sandeep Chauhan",
    photo: "/students/46.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shanskar Gupta",
    photo: "/students/47.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shaumya Mishra",
    photo: "/students/48.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
    badge: "↖️", // Branch Change OUT
  },
  {
    name: "Saurabh Patel",
    photo: "/students/49.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shantanu Shukla",
    photo: "/students/50.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shanu Singh",
    photo: "/students/51.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
    badge: "❌", // Left or YB
  },
  {
    name: "Shashank Pandey",
    photo: "/students/52.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
    badge: "↖️", // Branch Change OUT
  },
  {
    name: "Shashikant",
    photo: "/students/53.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shshwat Dubey",
    photo: "/students/54.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shivam",
    photo: "/students/55.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shivanshu Narayan Mall",
    photo: "/students/56.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "XXX",
    photo: "/students/57.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shreyanshi Gupta",
    photo: "/students/58.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Shidhant Chandra",
    photo: "/students/59.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
    badge: "❌", // Left or YB
  },
  {
    name: "Snehil Gupta",
    photo: "/students/60.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Somesh Shukla",
    photo: "/students/61.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Sonali Bhartiya",
    photo: "/students/62.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Suchdeep Singh",
    photo: "/students/63.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "shudhanshu Yadav",
    photo: "/students/64.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Vikash Kumar",
    photo: "/students/65.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Vinay Singh",
    photo: "/students/66.jpg",
    email: "xyz@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 1000000100",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Yuvraj Singh",
    photo: "/students/67.jpg",
    email: "yuvrajmail9044@gmail.com",
    rollNo: "2201100300067",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
  },
  {
    name: "Ashish Gautam",
    photo: "/students/L1.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
    badge: "📶", // Lateral Entry
  },
  {
    name: "Bashant Kumar",
    photo: "/students/L2.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
    badge: "📶", // Lateral Entry
  },
  {
    name: "Devanshi Katiyar",
    photo: "/students/L3.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
    badge: "📶", // Lateral Entry
  },
  {
    name: "Ishan Ravat",
    photo: "/students/L4.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
    badge: "📶", // Lateral Entry
  },
  {
    name: "Princy Yadav",
    photo: "/students/L5.jpg",
    email: "yuvrajmail9044@gmail.com",
    instagram: "https://instagram.com/yuvra_jsingh",
    linkedin: "https://linkedin.com/in/yuvrajsingh001",
    phone: "+91 9044589920",
    quote: "Dreaming, coding, and living every memory.",
    badge: "📶", // Lateral Entry
  }
];

const Students = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBadge, setFilterBadge] = useState("all");

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBadge = filterBadge === "all" || student.badge === filterBadge;
    return matchesSearch && matchesBadge;
  });

  const badgeOptions = [
    { value: "all", label: "All Students", icon: "👥" },
    { value: "↘️", label: "Branch Change - IN", icon: "↘️" },
    { value: "↖️", label: "Branch Change - OUT", icon: "↖️" },
    { value: "❌", label: "Year Back / Left", icon: "❌" },
    { value: "📶", label: "Lateral Entry", icon: "📶" },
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
            Meet The
          </span>
          <br />
          <span className="text-yellow-300">
            Batch
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Discover the brilliant minds of ECE 2022-26 batch. Each one with unique stories, dreams, and achievements.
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
                  placeholder="Search students by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Filter Dropdown */}
              <div className="w-full sm:w-auto">
                <select
                  value={filterBadge}
                  onChange={(e) => setFilterBadge(e.target.value)}
                  className="w-full sm:w-auto px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                >
                  {badgeOptions.map((option) => (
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
              key={`${searchTerm}-${filterBadge}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              Showing {filteredStudents.length} of {students.length} students
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Students Grid */}
      <motion.section
        className="py-8 px-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            layout
          >
            {filteredStudents.map((student, index) => (
              <motion.div
                key={student.name}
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
                <StudentCard {...student} />
              </motion.div>
            ))}
          </motion.div>

          {filteredStudents.length === 0 && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-white mb-2">No students found</h3>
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

export default Students;
