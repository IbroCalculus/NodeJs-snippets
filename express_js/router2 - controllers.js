
/*
EXPRESS ROUTER + CONTROLLERS

Express Router allows you to organize routes into separate files, while Controllers separate route definitions from request-handling logic.

PROJECT STRUCTURE:

my-express-app/
│
├── server.js
│
├── routes/
│   ├── userRoutes.js
│   └── productRoutes.js
│
└── controllers/
    ├── userController.js
    └── productController.js


================ controllers/userController.js ================

import express from "express";

// GET /users
export const getUsers = (req, res) => {
  res.json([
    { id: 1, name: "Ibrahim" },
    { id: 2, name: "John" },
  ]);
};

// GET /users/:id
export const getUserById = (req, res) => {
  const userId = req.params.id;

  res.json({
    message: "User retrieved successfully",
    userId,
  });
};

// POST /users
export const createUser = (req, res) => {
  const user = req.body;

  res.status(201).json({
    message: "User created successfully",
    user,
  });
};


================ controllers/productController.js ================

// GET /products
export const getProducts = (req, res) => {
  res.json([
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
  ]);
};

// GET /products/:id
export const getProductById = (req, res) => {
  const productId = req.params.id;

  res.json({
    message: "Product retrieved successfully",
    productId,
  });
};

// POST /products
export const createProduct = (req, res) => {
  const product = req.body;

  res.status(201).json({
    message: "Product created successfully",
    product,
  });
};


================ routes/userRoutes.js ================

import express from "express";
import { getUsers, getUserById, createUser } from "../controllers/userController.js";


const router = express.Router();


// GET /users
router.get("/", getUsers);

// GET /users/:id
router.get("/:id", getUserById);

// POST /users
router.post("/", createUser);

export default router;



================ routes/productRoutes.js ================

import express from "express";

import { getProducts, getProductById, createProduct } from "../controllers/productController.js";

const router = express.Router();

// GET /products
router.get("/", getProducts);

// GET /products/:id
router.get("/:id", getProductById);

// POST /products
router.post("/", createProduct);

export default router;


================ server.js ================

// npm install express cors

import express from "express";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();

const IP = "127.0.0.1";
const PORT = 3002;

app.use(cors());        // Enable CORS
app.use(express.json()); // Parse JSON request bodies


// Register routers
app.use("/users", userRoutes);
app.use("/products", productRoutes);

// 404 ERROR ROUTE
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.method} ${req.originalUrl} does not exist`,
  });
});


// START SERVER
app.listen(PORT, IP, () => {
  console.log(`Listening on ${IP}:${PORT}`);
});

// Run: node server.js
// Or: nodemon server.js

*/
