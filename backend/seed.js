const bcrypt = require("bcryptjs");
const sequelize = require("./src/config/database");
const User = require("./src/models/User");

async function seed() {
  await sequelize.sync({ force: true });

  const adminPass = await bcrypt.hash("admin123", 10);
  const empPass = await bcrypt.hash("emp123", 10);

  await User.create({
    employeeId: "ADM001",
    name: "Admin User",
    email: "admin@dayflow.com",
    password: adminPass,
    role: "admin",
  });

  await User.create({
    employeeId: "EMP001",
    name: "Employee User",
    email: "employee@dayflow.com",
    password: empPass,
    role: "employee",
  });

  console.log("Demo users created");
  process.exit();
}

seed();
