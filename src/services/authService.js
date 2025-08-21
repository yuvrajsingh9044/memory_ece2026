// Import student and faculty data
import { students } from '../data/studentsData';
import { faculty } from '../data/facultyData';

// Demo credentials for testing
const DEMO_CREDENTIALS = {
  email: "yuvrajmail9044@gmail.com",
  rollNo: "2201100300067",
  password: "Yuvraj@9044",
  name: "Yuvraj Singh",
  userType: "student"
};

// Demo faculty credentials
const DEMO_FACULTY_CREDENTIALS = {
  email: "faculty1@gmail.com",
  password: "Faculty@123",
  name: "Dr. Amit Kumar",
  userType: "faculty"
};

export const validateCredentials = (email, password, userType) => {
  // Check demo student credentials
  if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
    return {
      success: true,
      user: DEMO_CREDENTIALS
    };
  }

  // Check demo faculty credentials
  if (email === DEMO_FACULTY_CREDENTIALS.email && password === DEMO_FACULTY_CREDENTIALS.password) {
    return {
      success: true,
      user: DEMO_FACULTY_CREDENTIALS
    };
  }

  // Check registered users in localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const registeredUser = users.find(u => u.email === email && u.password === password);
  if (registeredUser) {
    return {
      success: true,
      user: registeredUser
    };
  }

  // Validate against student data (for existing students with any password)
  if (userType === "student") {
    const student = students.find(s => s.email === email);
    if (student) {
      // For demo purposes, accept any password for existing students
      return {
        success: true,
        user: {
          ...student,
          userType: "student",
          password: password
        }
      };
    }
  }

  // Validate against faculty data (for existing faculty with any password)
  if (userType === "faculty") {
    const facultyMember = faculty.find(f => f.email === email);
    if (facultyMember) {
      // For demo purposes, accept any password for existing faculty
      return {
        success: true,
        user: {
          ...facultyMember,
          userType: "faculty",
          password: password
        }
      };
    }
  }

  return {
    success: false,
    message: "Invalid credentials"
  };
};

export const validateRegistration = (email, rollNo, userType) => {
  // Check if user already exists
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
  if (existingUsers.find(u => u.email === email)) {
    return {
      success: false,
      message: "User already exists with this email"
    };
  }

  // Validate student registration
  if (userType === "student") {
    // Check if roll number is in valid range
    const rollNum = parseInt(rollNo);
    if (rollNum < 2201100300001 || rollNum > 2201100300067) {
      return {
        success: false,
        message: "Invalid roll number. Must be between 2201100300001-2201100300067"
      };
    }

    // Check if email exists in student data
    const student = students.find(s => s.email === email);
    if (!student) {
      return {
        success: false,
        message: "Email not found in student records. Please use your registered email."
      };
    }

    // Check if roll number matches the student
    if (student.rollNo && student.rollNo !== rollNo) {
      return {
        success: false,
        message: "Roll number does not match the student record"
      };
    }
  }

  // Validate faculty registration
  if (userType === "faculty") {
    // Check if email exists in faculty data
    const facultyMember = faculty.find(f => f.email === email);
    if (!facultyMember) {
      return {
        success: false,
        message: "Email not found in faculty records. Please use your registered email."
      };
    }
  }

  return {
    success: true,
    message: "Validation successful"
  };
};
