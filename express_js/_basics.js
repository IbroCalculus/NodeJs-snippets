// npm i express

import express from "express";

const app = express();

const IP = "127.0.0.1";
const PORT = 3001;

app.use(express.json()); // Middleware to parse JSON bodies (For post requests)

// ====================== GET REQUEST ======================

app.get("/", (req, res) => {
  // res.send("Hello Ibrahim! You are running"); // Returns string response
  res.json({ name: "Ibrahim", age: 25 });     // Returns JSON response
});

// ====================== JSON GET REQUEST ======================

const jsonData = {
  name: "Ibrahim",
  age: 25,
  city: "Cairo",
  occupation: "Software Engineer",
};

app.get("/get_json", (req, res) => {
  res.json(jsonData); // RETURNING JSON RESPONSE
});

// ====================== PATH PARAMETERS ======================

// Example: /api/user/10
app.get("/api/user/:id", (req, res) => {
  const userId = req.params.id;

  res.json({
    message: "User retrieved successfully",
    userId: userId,
  });
});

// ====================== QUERY PARAMETERS ======================

// Example: /api/products?category=electronics&limit=10
app.get("/api/products", (req, res) => {
  const category = req.query.category;
  const limit = req.query.limit;

  // const { category, limit } = req.query;

  res.json({
    category: category,
    limit: limit,
  });
});

// ====================== JSON POST REQUEST ======================

// Example: POST /api/user
// Request Body: { "name": "Ibrahim", "email": "ibrahim@example.com", "age": 25 }

app.post("/api/user", (req, res) => {
  const { name, email, age } = req.body;

  console.log("Received data:", req.body);

  res.status(201).json({
    message: "User created successfully",
    user: {
      name,
      email,
      age,
    },
  });
});


// ====================== 404 ERROR ROUTE ======================

app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.method} ${req.originalUrl} does not exist`,
  });
});

// ====================== START SERVER ======================

app.listen(PORT, IP, () => {
  console.log(`Listening on ${IP}:${PORT}`);
});

// Run same way. ie node _basics or nodemon _basics
