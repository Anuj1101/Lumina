const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const dns = require("dns");
const cors = require("cors");
const connectDB = require("./config/db");
const cloudinary=require('./config/cloudinary')
const authRoutes = require("./routes/authaRoutes");
const documentRoutes=require('./routes/documentRoutes')

const app = express();
dns.setServers(["8.8.8.8", "8.8.4.4"]);

connectDB();
console.log(cloudinary.config().cloud_name)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use("/api/document",documentRoutes)
app.use("/api/auth", authRoutes);
app.listen(process.env.PORT, () => {
  console.log("server is running on http://localhost:" + process.env.PORT);
});
