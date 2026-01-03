import { useEffect, useState } from "react";
import axios from "axios";

function Leave() {
  const role = localStorage.getItem("role");

  const [leaves, setLeaves] = useState([]);
  const [type, setType] = useState("Paid");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [myLeaves, setMyLeaves] = useState([]);



  const fetchLeaves = () => {
    axios.get("http://localhost:5000/api/leave").then((res) => {
      setLeaves(res.data);
    });
  };

  useEffect(() => {
  if (role === "admin") {
    fetchLeaves();
  } else {
    fetchMyLeaves();
  }
}, []);


  const fetchMyLeaves = () => {
  axios.get("http://localhost:5000/api/leave").then((res) => {
    const filtered = res.data.filter(
      (l) => l.employeeName === "Employee User"
    );
    setMyLeaves(filtered);
  });
};
  const deleteLeave = async (id) => {
  await axios.delete(`http://localhost:5000/api/leave/${id}`);
  fetchMyLeaves();
};

  const submitLeave = async () => {
  await axios.post("http://localhost:5000/api/leave", {
    employeeName: "Employee User",
    type,
    fromDate,
    toDate,
    reason,
  });

  setMessage("Leave Application Submitted");
  fetchMyLeaves();   

  setFromDate("");
  setToDate("");
  setReason("");
};



  const updateStatus = async (id, status) => {
    await axios.post(`http://localhost:5000/api/leave/${id}`, { status });
    fetchLeaves();
  };

  if (role === "admin") {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Leave Requests (Admin)</h1>

        {leaves.map((l) => (
          <div key={l.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
            <p><b>{l.employeeName}</b> — {l.type}</p>
            <p>{l.fromDate} to {l.toDate}</p>
            <p>Status: {l.status}</p>

            {l.status === "Pending" && (
              <>
                <button onClick={() => updateStatus(l.id, "Approved")}>Approve</button>
                <button onClick={() => updateStatus(l.id, "Rejected")}>Reject</button>
              </>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Apply for Leave</h1>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Paid</option>
        <option>Sick</option>
        <option>Unpaid</option>
      </select>

      <br /><br />

      <input type="date" onChange={(e) => setFromDate(e.target.value)} />
      <input type="date" onChange={(e) => setToDate(e.target.value)} />

      <br /><br />

      <textarea placeholder="Reason" onChange={(e) => setReason(e.target.value)} />

      <br /><br />

      <button onClick={submitLeave}>Submit Leave</button>
      {message && <p style={{ color: "green" }}>{message}</p>}
      <h2 style={{ marginTop: "30px" }}>My Leave Requests</h2>

{myLeaves.length === 0 && <p>No leave requests yet.</p>}

{myLeaves.map((l) => (
  <div
    key={l.id}
    style={{
      border: "1px solid #ccc",
      padding: "10px",
      marginTop: "10px",
    }}
  >
    <p>
      <b>{l.type}</b> | {l.fromDate} → {l.toDate}
    </p>
    <p>Status: <b>{l.status}</b></p>
  </div>
))}


    </div>
  );
}

export default Leave;
