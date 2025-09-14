const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(cors());

// Nodemailer transporter (using Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "Aaliyahxcxv@gmail.com", // Replace with your email
    pass: "Maryland@59", // Replace with your email password or app-specific password
  },
});

// Endpoint to send email
app.post("/send-email", async (req, res) => {
  const { userEmail, transactionType, amount, status } = req.body;

  const mailOptions = {
    from: "Aaliyahxcxv@gmail.com",
    to: userEmail,
    subject: `Transaction ${status}: ${transactionType}`,
    text: `Your ${transactionType} of $${amount} has been ${status}.`,
    html: `<p>Your ${transactionType} of <strong>$${amount}</strong> has been <strong>${status}</strong>.</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});