const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ============================
// MongoDB Connection
// ============================
mongoose.connect("mongodb://127.0.0.1:27017/SLALogin")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ============================
// User Schema
// ============================
const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model("User", userSchema);

// ============================
// Create Demo Users (One Time)
// ============================
async function createUsers() {
  const count = await User.countDocuments();
  if (count === 0) {
    await User.insertMany([
      { username: "admin", password: "admin123" },
      { username: "tech", password: "tech123" }
    ]);
    console.log("Demo users created");
  }
}
createUsers();

// ============================
// LOGIN API
// ============================
app.post("/SLALogin", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (user) {
    res.json({ success: true, message: "Login successful" });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});



/* ============================
   Ticket Schema (NEW)
============================ */
const ticketSchema = new mongoose.Schema({
  subject: String,
  client: String,
  priority: String,
  assigned: String,
  status: String,
  created: String
});

const Ticket = mongoose.model("Ticket", ticketSchema);

/* ============================
   Create Demo Users (One Time)
============================ */
async function createUsers() {
  const count = await User.countDocuments();
  if (count === 0) {
    await User.insertMany([
      { username: "admin", password: "admin123" },
      { username: "tech", password: "tech123" }
    ]);
    console.log("Demo users created");
  }
}
createUsers();

// Get All Tickets
app.get("/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ _id: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tickets" });
  }
});

// Create Ticket
app.post("/tickets", async (req, res) => {
  try {
    const { subject, client, priority, assigned, status } = req.body;

    const newTicket = new Ticket({
      subject,
      client,
      priority,
      assigned,
      status,
      created: new Date().toLocaleString()
    });

    await newTicket.save();
    res.json(newTicket);

  } catch (err) {
    res.status(500).json({ message: "Error creating ticket" });
  }
});




// ============================
// Start Server
// ============================
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
