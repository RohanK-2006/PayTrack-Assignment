import express from "express";
import cors from "cors";
import PaymentAPIs from "./routes/PaymentRoutes";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Payment Tracker Backend is running!",
  });
});

app.use("/payments", PaymentAPIs);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
