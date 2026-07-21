const express = require("express");
const userRouter = require("./routes/userRouter");
const blogRouter = require("./routes/blogRouter");
const mongoose = require('mongoose');
const donationRoute = require("./routes/donationRoute.js");
const cors = require("cors")
const app = express();
require('dotenv').config();
const dns = require('node:dns');


dns.setDefaultResultOrder('ipv4first');

const allowedOrigins = [
  'https://node-eta-virid.vercel.app', 
  'http://localhost:5173', 
  'http://localhost:3000'
];
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000; 
app.use(cors({
  origin: [
  'https://node-eta-virid.vercel.app',
  'http://localhost:5173', 
  'http://localhost:3000'
],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


app.get('/test-connection', (req, res) => {
  res.json({ message: "Backend is fully reachable and CORS is fixed!" });
});

app.use(express.json());

app.use("/api/donation", donationRoute);

app.use("/user", userRouter);

app.use("/blog", blogRouter);

app.get("/", (req, res) => {
  res.send("server is running");
});




mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'));

app.listen(PORT, () => console.log("server is listening on port 3000"));