const Staff = require("../models/staffModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


async function registerStaff(staffData) {
  const { name, email, password, department } = staffData;

  const alreadyExisting = await Staff.findOne({ email });
  if (alreadyExisting) {
    throw new Error("Staff with this email already exists");
  }

  const staff = new Staff({ name, email, password, department });
  await staff.save();

  const { password: _, ...staffDataWithoutPassword } = staff.toObject();
  return staffDataWithoutPassword;
}

async function loginStaff(email, password) {
  const staff = await Staff.findOne({ email });
  if (!staff) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, staff.password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    { id: staff._id, department: staff.department },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return { staff, token };
}

async function me(id) {
  const staff = await Staff.findById(id);
  if (!staff) throw new Error("Staff not found");

  const { password, ...staffData } = staff.toObject();
  return staffData;
}

module.exports = {
  registerStaff,
  loginStaff,
  me
};
