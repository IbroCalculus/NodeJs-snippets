/*
Express Router allows you to organize your routes into separate files instead of putting all your endpoints inside one main server file.

For example, the structure of your project could look like this:

  my-express-app/
    │
    ├── server.js
    │
    └── routes/
        ├── userRoutes.js
        └── productRoutes.js


---------------- userRoutes.js ----------------

import express from "express";

const router = express.Router();

// GET /users
router.get("/", (req, res) => {
  res.json([
    { id: 1, name: "Ibrahim" },
    { id: 2, name: "John" },
  ]);
});

// GET /users/:id
router.get("/:id", (req, res) => {
  res.json({
    userId: req.params.id,
  });
});

// POST /users
router.post("/", (req, res) => {
  const user = req.body;

  res.status(201).json({
    message: "User created successfully",
    user,
  });
});

export default router;



---------------- productRoutes.js ----------------

import express from "express";

const router = express.Router();

// GET /products
router.get("/", (req, res) => {
  res.json([
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
  ]);
});

// GET /products/:id
router.get("/:id", (req, res) => {
  res.json({
    productId: req.params.id,
  });
});

// POST /products
router.post("/", (req, res) => {
  const product = req.body;

  res.status(201).json({
    message: "Product created successfully",
    product,
  });
});

export default router;


---------------- server.js ----------------

import express from "express";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";

import cors from "cors";

const app = express();
app.use(cors());

const IP = "127.0.0.1";
const PORT = 3002;

app.use(express.json());


// Register routers
app.use("/users", userRoutes);                  // E.g: http://127.0.0.1:3002/users/2
app.use("/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.method} ${req.originalUrl} does not exist`,
  });
});

app.listen(PORT, IP, () => {
  console.log(`Listening on ${IP}:${PORT}`);
});



*/