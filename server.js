const express = require("express");
const studentRoutes = require("./routes/routes");
const connectDB = require("./db"); 

const app = express();

app.use(express.json());

app.use("/students", studentRoutes);


app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});


const PORT = 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((err) => {
  console.error("Failed to connect to database:", err);
});