const express = require("express");
const cors = require("cors");
const sequelize = require("./src/config/database");

const authRoutes = require("./src/routes/auth");

const employees = [
  { id: "EMP001", name: "Amit Sharma", role: "Employee", dept: "Engineering", status: "Active" },
  { id: "EMP002", name: "Neha Verma", role: "Employee", dept: "HR", status: "Active" },
  { id: "EMP003", name: "Rahul Singh", role: "Employee", dept: "Finance", status: "Inactive" },
  { id: "EMP004", name: "Priya Patel", role: "Employee", dept: "Marketing", status: "Active" },
  { id: "EMP005", name: "Karan Mehta", role: "Employee", dept: "Sales", status: "Active" },
];

const leaveRequests = [];
const attendanceRecords = [];



const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Dayflow HRMS Backend Running");
});
app.get("/api/employees", (req, res) => {
  res.json(employees);
});
app.post("/api/leave", (req, res) => {
  console.log("LEAVE RECEIVED:", req.body);

  const { employeeName, type, fromDate, toDate, reason } = req.body;

  const newLeave = {
    id: Date.now(),
    employeeName,
    type,
    fromDate,
    toDate,
    reason,
    status: "Pending",
  };

  leaveRequests.push(newLeave);
  res.json({ message: "Leave request submitted" });
});
app.get("/api/leave", (req, res) => {
  res.json(leaveRequests);
});
app.post("/api/leave/:id", (req, res) => {
  const { status } = req.body;
  const leave = leaveRequests.find((l) => l.id == req.params.id);

  if (leave) {
    leave.status = status;
    res.json({ message: "Status updated" });
  } else {
    res.status(404).json({ message: "Leave not found" });
  }
});
app.delete("/api/leave/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = leaveRequests.findIndex((l) => l.id === id);

  if (index !== -1) {
    leaveRequests.splice(index, 1);
    res.json({ message: "Leave request deleted" });
  } else {
    res.status(404).json({ message: "Leave not found" });
  }
});

app.post("/api/attendance/checkin", (req, res) => {
  const { employeeName } = req.body;

  const today = new Date().toLocaleDateString();
  const time = new Date().toLocaleTimeString();

  const alreadyCheckedIn = attendanceRecords.find(
    (a) => a.employeeName === employeeName && a.date === today
  );

  if (alreadyCheckedIn) {
    return res.json({ message: "Already checked in today" });
  }

  attendanceRecords.push({
    employeeName,
    date: today,
    checkIn: time,
    checkOut: "--",
  });

  res.json({ message: "Checked in successfully" });
});
app.post("/api/attendance/checkout", (req, res) => {
  const { employeeName } = req.body;
  const today = new Date().toLocaleDateString();

  const record = attendanceRecords.find(
    (a) => a.employeeName === employeeName && a.date === today
  );

  if (!record) {
    return res.json({ message: "Please check in first" });
  }

  record.checkOut = new Date().toLocaleTimeString();
  res.json({ message: "Checked out successfully" });
});
app.get("/api/attendance", (req, res) => {
  res.json(attendanceRecords);
});




sequelize.sync().then(() => {
  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
});
