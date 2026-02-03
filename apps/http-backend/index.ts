import express from "express";
import userRouter from "./routes/user.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || "";

app.use(express.json());
async function main() {
  try {
    app.use("/api/user", userRouter);
    app.get("/", (req, res) => {
      return res.status(201).json({ message: "hi there !" });
    });

    app.listen(PORT, () => {
      console.log(`server is runnnig on port:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}

main()
