import express from "express";

const app = express();
const PORT = process.env.PORT || 3000; // Render sets PORT

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));