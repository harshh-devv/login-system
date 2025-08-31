const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: true
}));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Dummy in-memory database
const users = {};

// Routes
app.get("/", (req, res) => {
    res.redirect("/login");
});

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "views/register.html"));
});

app.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (users[username]) {
        return res.send("<h2>User already exists! Try another username.</h2><a href='/register'>Back</a>");
    }

    users[username] = password;
    res.redirect("/login");
});

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views/login.html"));
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (users[username] && users[username] === password) {
        req.session.username = username;
        return res.redirect("/secured");
    }
    res.send("<h2>Invalid credentials! Please try again.</h2><a href='/login'>Back</a>");
});

app.get("/secured", (req, res) => {
    if (req.session.username) {
        res.sendFile(path.join(__dirname, "views/secured.html"));
    } else {
        res.redirect("/login");
    }
});

app.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/login");
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
