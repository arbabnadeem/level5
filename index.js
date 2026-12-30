import express from "express";
import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT || 5000;

const app = express();

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "hello sahil v3",
  });
});

app.get("/health", (req, res) => {
  return res.status(200).json({
    message: "all good",
  });
});

app.listen(port, () => {
  console.log(`server started at port ${port}`);
});
