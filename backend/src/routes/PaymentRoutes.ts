
import express from "express";

const PaymentAPIs = express.Router();

interface Payment {
  id: string;
  recipient: string;
  amount: number;
  description: string;
  date: string;
}

// sample record
let payments: Payment[] = [
  {
    id: "1",
    recipient: "Alex Johnson",
    amount: 1250,
    description: "Monthly subscription",
    date: new Date().toISOString(),
  },
  {
    id: "2",
    recipient: "Sarah Williams",
    amount: 850,
    description: "Dinner payment",
    date: new Date().toISOString(),
  },
  {
    id: "3",
    recipient: "Michael Brown",
    amount: 2400,
    description: "Project payment",
    date: new Date().toISOString(),
  },  
];

// GET all payments
PaymentAPIs.get("/", (req, res) => {
    const totalAmt = payments.reduce((acc, payment) => acc + payment.amount, 0);
    return res.status(200).json({success: true,count: payments.length,totalAmt, data: payments });
})

// POST a new payment
PaymentAPIs.post("/", (req, res) => {
    const { recipient, amount, description } = req.body;
    if (!recipient || !amount || !description) {
        return res.status(400).json({success: false, message: "Recipient, amount, and description are required." });
    }
    if (
        typeof recipient !== "string" ||
        !recipient.trim() ||
        typeof description !== "string" ||
        !description.trim() ||
        amount === undefined ||
        amount === null ||
        amount === "" ||
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0
    ) {
    return res.status(400).json({ success: false, message: "Please provide valid payment details." });
  }
  const newPayment: Payment = {
    id: (payments.length + 1).toString(),
    recipient: recipient.trim(),
    amount: Number(amount),
    description: description.trim(),
    date: new Date().toISOString(),
  };

  payments.push(newPayment);

  return res.status(201).json({ success: true, message: "Payment added successfully.", data: newPayment });

})

export default PaymentAPIs;
