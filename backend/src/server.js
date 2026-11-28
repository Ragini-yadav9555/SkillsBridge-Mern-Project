import dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
import db from "./config/db/connectToDB.js"
app.get("/health", (req, res) => {
    res.send({ success: true, message: "Server is Running Perfectly..." });
})

const PORT = process.env.PORT || 4400;

app.listen(PORT, () => {
    console.log(`Server Started
Access at: http://localhost:${PORT}/health`);   
})