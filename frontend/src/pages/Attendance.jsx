import { useEffect, useState } from "react";
import axios from "axios";

function Attendance() {
  const role = localStorage.getItem("role");
  const employeeName = "Employee User";

  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState("");

  const fetchAttendance = () => {
    axios.get("http://localhost:5000/api/attendance").then((res) => {
      if (role === "admin") {
        setRecords(res.data);
      } else {
        setRecords(
          res.data.filter((r) => r.employeeName === employeeName)
        );
      }
    });
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const checkIn = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/attendance/checkin",
      { employeeName }
    );
    setMessage(res.data.message);
    fetchAttendance();
  };

  const checkOut = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/attendance/checkout",
      { employeeName }
    );
    setMessage(res.data.message);
    fetchAttendance();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Attendance</h1>

      {role === "employee" && (
        <>
          <button onClick={checkIn}>Check In</button>
          <button onClick={checkOut} style={{ marginLeft: "10px" }}>
            Check Out
          </button>
          {message && <p style={{ color: "green" }}>{message}</p>}
        </>
      )}

      <table
        border="1"
        cellPadding="10"
        style={{ marginTop: "20px", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Employee</th>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td>{r.employeeName}</td>
              <td>{r.date}</td>
              <td>{r.checkIn}</td>
              <td>{r.checkOut}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;
