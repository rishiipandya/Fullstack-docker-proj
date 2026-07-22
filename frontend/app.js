const express = require("express");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Home page
app.get("/", (req, res) => {
    res.render("index", { message: null });
});

// Handle form submission
app.post("/submit", async (req, res) => {
    try {
        const response = await axios.post(
            "http://backend:5000/process",
            {
                name: req.body.name,
                email: req.body.email
            }
        );

        res.render("index", {
            message: response.data.message
        });

    } catch (error) {
        console.error(error.message);

        res.render("index", {
            message: "Could not connect to backend."
        });
    }
});

app.listen(3000, () => {
    console.log("Frontend running on port 3000");
});