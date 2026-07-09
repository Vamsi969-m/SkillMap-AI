require("dotenv").config();

const express = require("express");
const cors = require("cors");

const roadmapRoutes = require("./routes/roadmapRoutes");

const app = express();

app.use(cors({
  origin: true,
}));
app.use(express.json());

app.use("/api/roadmap", roadmapRoutes);

app.get("/", (req, res) => {
  res.send("Server Running...");
});

const PORT = process.env.PORT || 5000;

// Render may provide a dynamic port; Express must listen on that.
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
