/* 
CORS (Cross-Origin Resource Sharing): forces the browser to check if the frontend is allowed to access the backend. It is a security feature of the browser.
It is a browser security mechanism that controls whether a web application running on one origin can access resources from another origin.

An origin consists of three things:
    - Protocol (http or https)
    - Hostname (localhost)
    - Port (5173 or 3001)

By default, browsers restrict frontend JavaScript from reading cross-origin responses unless the server allows it.

*/


// npm install cors

import express from "express";
import cors from "cors";

const app = express();

const IP = "127.0.0.1";
const PORT = 3001;



// CORS configuration

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://mywebsite.com"
];

app.use(cors({
  origin: allowedOrigins,                                   // Allow requests from these origins
  methods: ["GET", "POST", "PUT", "DELETE"],                // Allow these HTTP methods
  allowedHeaders: ["Content-Type", "Authorization"],        // Allow these headers
  credentials: true                                         // Allow cookies to be sent with requests
}));

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Ibrahim" }
  ]);
});

app.listen(PORT, IP, () => {
  console.log(`Server running at http://${IP}:${PORT}`);
});
