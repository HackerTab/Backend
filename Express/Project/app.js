const path = require("path");
const express = require("express");
const workingHours = require("./middleware/workingHours");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Apply working-hours verification to all page routes
app.use(workingHours);

app.get("/", (req, res) => {
    res.render("home", { title: "Home", activePage: "home" });
});

app.get("/services", (req, res) => {
    res.render("services", { title: "Our Services", activePage: "services" });
});

app.get("/contact", (req, res) => {
    res.render("contact", {
        title: "Contact Us",
        activePage: "contact",
        submitted: false,
    });
});

app.post("/contact", (req, res) => {
    res.render("contact", {
        title: "Contact Us",
        activePage: "contact",
        submitted: true,
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});