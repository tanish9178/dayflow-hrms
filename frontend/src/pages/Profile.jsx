function Profile() {
  // Mock employee profile data
  const profile = {
    name: "Employee User",
    employeeId: "EMP001",
    email: "employee@dayflow.com",
    department: "Engineering",
    role: "Software Engineer",
    dateOfJoining: "15 March 2023",
    phone: "+91 98765 43210",
    address: "Bengaluru, Karnataka, India",
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px" }}>
      <h1>My Profile</h1>

      <table
        border="1"
        cellPadding="10"
        style={{ marginTop: "20px", borderCollapse: "collapse", width: "100%" }}
      >
        <tbody>
          <tr>
            <td><b>Name</b></td>
            <td>{profile.name}</td>
          </tr>
          <tr>
            <td><b>Employee ID</b></td>
            <td>{profile.employeeId}</td>
          </tr>
          <tr>
            <td><b>Email</b></td>
            <td>{profile.email}</td>
          </tr>
          <tr>
            <td><b>Department</b></td>
            <td>{profile.department}</td>
          </tr>
          <tr>
            <td><b>Role</b></td>
            <td>{profile.role}</td>
          </tr>
          <tr>
            <td><b>Date of Joining</b></td>
            <td>{profile.dateOfJoining}</td>
          </tr>
          <tr>
            <td><b>Phone</b></td>
            <td>{profile.phone}</td>
          </tr>
          <tr>
            <td><b>Address</b></td>
            <td>{profile.address}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Profile;
