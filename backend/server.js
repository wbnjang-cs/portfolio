import express from "express";

//make express app
const app = express();

//make port
const port = process.env.Port || 3000;

//start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
//====================================================================

app.get("/sync-error", (req, res) => {
  throw new Error("Synchronous error occurred!");
});
// Custom error handler
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});