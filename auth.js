const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

const User = require("../models/User");
const isAuthenticated = require("../middleware/authMiddleware");

// Home
router.get("/", (req, res) => {
    res.redirect("/login");
});

// Register Page
router.get("/register", (req, res) => {
    res.render("register");
});

// Register User
router.post("/register", async (req, res) => {
    try {

        const { name, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.send("Email already registered.");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect("/login");

    } catch (err) {
        console.log(err);
        res.send("Registration Failed");
    }
});

// Login Page
router.get("/login", (req, res) => {
    res.render("login");
});

// Login User
router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User not found");
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.send("Incorrect Password");
        }

        req.session.user = user;

        res.redirect("/dashboard");

    } catch (err) {

        console.log(err);
        res.send("Login Failed");

    }

});

// Dashboard
router.get("/dashboard", isAuthenticated, (req, res) => {

    res.render("dashboard", {
        user: req.session.user
    });

});

// Logout
router.get("/logout", (req, res) => {

    req.session.destroy(() => {
        res.redirect("/login");
    });

});

module.exports = router;