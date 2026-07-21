const express = require("express");
const dotenv = require("dotenv");
const dns=require("dns");
const cors = require("cors");
const connectDB = require("./config/db");
dotenv.config();
const app = express();
dns.setServers(['8.8.8.8','8.8.4.4']);

connectDB();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json());
app.listen(process.env.PORT,()=>{
    console.log("server is running on http://localhost:"+process.env.PORT);
})