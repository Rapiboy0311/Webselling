const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const router = express.Router();

// MYSQL CONNECTION
const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "Capstone2",
    password: "Capstone2024",
    database: "WebSelling"
});

db.connect(err => {
    if (err) console.error(err);
});

// ======================
// GET ALL PRODUCTS (3dDesign)
// ======================
router.get("/products", (req, res) => {

    db.query("SELECT * FROM `3dDesign`", (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database error" });
        }

        res.json(results);
    });

});

// ======================
// GET MODEL BY ID
// ======================
router.get("/model/:id", (req, res) => {

    const id = req.params.id;

    const sql = "SELECT model FROM `3dDesign` WHERE id = ?";

    db.query(sql, [id], (err, results) => {

        if (err || results.length === 0) {
            return res.status(404).send("Model not found");
        }

        const fileName = results[0].model;

        res.sendFile(
            path.join(__dirname, "../webselling/models", fileName)
        );

    });

});

module.exports = router;
