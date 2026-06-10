const express = require("express");
const cors = require("cors");
const processGraph = require("./graphProcessor");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API Running");
});

app.post("/api/graph", (req, res) => {
    const { edges } = req.body;

    const result = processGraph(edges || []);

    res.json({
        user_id: "12345",
        email_id: "sumit.pathak.btech2023@sitpune.edu.in",
        enrollment_number: "23070122255",
        ...result
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});