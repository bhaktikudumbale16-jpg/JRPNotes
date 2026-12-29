
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const supabase = require("./config/supabase");

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));
app.use("/api/departments", require("./routes/departmentRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
app.use("/api/faculty", require("./routes/facultyRoutes"));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    // Test Supabase connection
    const { data, error } = await supabase.storage.listBuckets();

    if (error) {
      console.error("Supabase connection failed:", error.message);
    } else {
      console.log("Supabase connected successfully!");
      console.log(
        "Available buckets:",
        data.map((bucket) => bucket.name)
      );
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
