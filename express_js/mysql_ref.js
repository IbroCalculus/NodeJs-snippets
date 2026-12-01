/* 
------------ Work with MySQL Connection -------------

cmd > npm install mysql2

my-express-app/
│
├── config/
│   └── database.js
│
├── routes/
├── controllers/
├── server.js
└── package.json



---------------- config/database.js ----------------

import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "your_password",
    database: "nodejs_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;



================ controllers/userController.js ================


---------------- Retrieve records (SELECT) ----------------

import db from "../config/database.js";

export const getUsers = async (req, res) => {
    try {
        const [users] = await db.query(
            "SELECT * FROM users"
        );

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: "Database error",
            error: error.message
        });
    }
};



---------------- Insert records (INSERT) ----------------

export const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        const [result] = await db.execute(
            "INSERT INTO users (name, email) VALUES (?, ?)",
            [name, email]
        );

        res.status(201).json({
            message: "User created successfully",
            user_id: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: "Database error",
            error: error.message
        });
    }
};



---------------- Update records (UPDATE) ----------------

export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;

        const [result] = await db.execute(
            "UPDATE users SET name = ?, email = ? WHERE id = ?",
            [name, email, id]
        );

        res.json({
            message: "User updated successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({
            message: "Database error",
            error: error.message
        });
    }
};



---------------- Delete records (DELETE) ----------------

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.execute(
            "DELETE FROM users WHERE id = ?",
            [id]
        );

        res.json({
            message: "User deleted successfully",
            affectedRows: result.affectedRows
        });

    } catch (error) {
        res.status(500).json({
            message: "Database error",
            error: error.message
        });
    }
};


---------------- Test your connection ----------------

pool.getConnection()
    .then(connection => {
        console.log("MySQL connected successfully!");
        connection.release();
    })
    .catch(error => {
        console.error("MySQL connection failed:", error.message);
    });

*/