// //
// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // REGISTER
// exports.register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     // Validate required fields
//     if (!name || !email || !password) {
//       return res.status(400).json({
//         message: "Name, email and password are required",
//       });
//     }

//     // Validate password length
//     if (password.length < 8) {
//       return res.status(400).json({
//         message: "Password must contain at least 8 characters",
//       });
//     }

//     // Check existing user
//     const normalizedEmail = email.trim().toLowerCase();

//     const existingUser = await User.findOne({
//       email: normalizedEmail,
//     });

//     if (existingUser) {
//       return res.status(409).json({
//         message: "User already exists",
//       });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 12);

//     // Public registration always creates a Student
//     const user = await User.create({
//       name: name.trim(),
//       email: normalizedEmail,
//       password: hashedPassword,
//       role: "student",
//     });

//     return res.status(201).json({
//       message: "Registered successfully",
//     });
//   } catch (error) {
//     console.error("Registration Error:", error);

//     if (error.code === 11000) {
//       return res.status(409).json({
//         message: "Email already registered",
//       });
//     }

//     return res.status(500).json({
//       message: "Server error",
//     });
//   }
// };

// // LOGIN
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({
//         message: "Email and password are required",
//       });
//     }

//     const normalizedEmail = email.trim().toLowerCase();

//     const user = await User.findOne({
//       email: normalizedEmail,
//     });

//     // DEBUG 1: Check whether the student exists
//     console.log("Login attempt:", normalizedEmail);
//     console.log("Student found:", !!user);

//     if (!user) {
//       return res.status(401).json({
//         message: "Invalid email or password",
//       });
//     }

//     // Check account status
//     console.log("Account status:", user.status);

//     if (user.status !== "active") {
//       return res.status(403).json({
//         message: "Your account is suspended",
//       });
//     }

//     // Compare password
//     const isMatch = await bcrypt.compare(password, user.password);

//     // DEBUG 2: Check password comparison
//     console.log("Password comparison:", isMatch);

//     if (!isMatch) {
//       return res.status(401).json({
//         message: "Invalid email or password",
//       });
//     }

//     // Generate JWT
//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     return res.status(200).json({
//       message: "Login successful",
//       token,
//       role: user.role,
//       userId: user._id,
//       name: user.name,
//     });
//   } catch (error) {
//     console.error("Login Error:", error);

//     return res.status(500).json({
//       message: "Server error",
//     });
//   }
// };

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Official JRPNotes academic programmes
const academicPrograms = {
  "Computer Science & Applications": [
    {
      name: "Bachelor of Computer Applications",
      duration: 3,
    },
    {
      name: "M.Sc. Computer Science",
      duration: 2,
    },
  ],

  "Fashion Design": [
    {
      name: "Fashion Design",
      duration: 4,
    },
  ],

  "Clinical Laboratory Science": [
    {
      name: "B.Sc. Clinical Laboratory Science",
      duration: 3,
    },
  ],

  Microbiology: [
    {
      name: "B.Sc. Microbiology",
      duration: 3,
    },
    {
      name: "M.Sc. Microbiology",
      duration: 2,
    },
  ],
};

// REGISTER STUDENT
exports.register = async (req, res) => {
  try {
    const { name, email, password, department, program, studyYear } = req.body;

    // Validate required fields
    if (!name || !email || !password || !department || !program || !studyYear) {
      return res.status(400).json({
        message: "Please complete all registration fields.",
      });
    }

    if (typeof email !== "string" || typeof name !== "string" || typeof password !== "string") {
      return res.status(400).json({
        message: "Invalid registration information.",
      });
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName || !normalizedEmail) {
      return res.status(400).json({
        message: "Name and email are required.",
      });
    }

    // Validate password
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    // Validate department and programme relationship
    const availablePrograms = academicPrograms[department];

    const selectedProgram = availablePrograms?.find((item) => item.name === program);

    if (!selectedProgram) {
      return res.status(400).json({
        message: "Please select a valid department and programme.",
      });
    }

    // Validate study year against course duration
    const yearMatch = /^Year ([1-4])$/.exec(studyYear);
    const yearNumber = yearMatch ? Number(yearMatch[1]) : 0;

    if (!yearNumber || yearNumber > selectedProgram.duration) {
      return res.status(400).json({
        message: "Invalid year selected for this programme.",
      });
    }

    // Check existing student
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "This email is already registered.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create student
    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: hashedPassword,
      role: "student",
      status: "active",
      department,
      program,
      studyYear,
    });

    return res.status(201).json({
      message: "Student registered successfully.",
      userId: user._id,
    });
  } catch (error) {
    console.error("Registration Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered.",
      });
    }

    return res.status(500).json({
      message: "Registration failed. Please try again.",
    });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    if (user.status !== "active") {
      return res.status(403).json({
        message: "Your account is suspended.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    return res.status(200).json({
      message: "Login successful.",
      token,
      role: user.role,
      userId: user._id,
      name: user.name,
      department: user.department,
      program: user.program,
      studyYear: user.studyYear,
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      message: "Login failed. Please try again.",
    });
  }
};
