
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import StudentCard from "../components/StudentCard";
import Navbar from "../components/Navbar";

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
    //instagram: "https://instagram.com/",
    //linkedin: "https://linkedin.com/in/",
    //github: "https://github.com/",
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
    //linkedin: "https://linkedin.com/in/",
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
    //linkedin: "https://linkedin.com/in/yuvrajsingh001",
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
    //linkedin: "https://linkedin.com/in/",
    phone: "+91 7317462588",
    quote: "Hello World.",
  },
  {
    name: "Anubhav Singh",
    photo: "/students/13.jpg",
    email: "as9183181@gmail.com",
    //instagram: "https://instagram.com/",
   // linkedin: "https://linkedin.com/in/",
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
  },
];

const Students = () => {
  useEffect(() => {
    AOS.init({ duration: 900, offset: 120, easing: "ease-in-out" });
    setTimeout(() => AOS.refresh(), 100);
  }, []);

  return (
    <>
      <Navbar />

      <section className="pt-24 min-h-screen bg-gray-50 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-10">
          Meet the Batch ✨
        </h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {students.map((student, index) => (
            <StudentCard key={index} {...student} />
          ))}
        </div>
      </section>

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

export default Students;
