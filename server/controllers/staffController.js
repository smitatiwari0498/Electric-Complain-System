import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
  findAdmin,
  getAllStaffModel,
  insertStaffModel,
  deleteStaffModel,
  updateStaffModel,
  getAllZonesModel,
  getAllRolesModel,
  sendStaffEmail,
  findStaffById,
  getStaffComplaintsModel,
} from "../Models/staffModel.js";
  
/* ================= ADMIN LOGIN ================= */
export const adminLogin = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password?.trim()) {
      return res.status(400).json({ message: "Password required" });
    }

    const result = await findAdmin();

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Admin not found" });
    }

    const admin = result.rows[0];

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { staff_id: admin.staff_id, role: admin.role_name },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      admin: {
        staff_id:   admin.staff_id,
        first_name: admin.first_name,
        role:       admin.role_name,
      },
    });
  } catch (error) {
    console.error("ADMIN LOGIN ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= GET STAFF PROFILE ================= */
export const getStaffProfile = async (req, res) => {
  try {
    return res.status(200).json({ message: "Protected data", user: req.user });
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= GET ALL STAFF ================= */
export const getAllStaff = async (req, res) => {
  try {
    const result = await getAllStaffModel();
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("GET STAFF ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= INSERT STAFF ================= */
export const insertStaff = async (req, res) => {
  try {
    const {
      first_name, last_name, mobile_number,
      password, email, role_id, zone_id,
    } = req.body;

    if (!first_name?.trim() || !mobile_number?.trim() || !password?.trim() || !role_id || !zone_id) {
      return res.status(400).json({
        message: "first_name, mobile_number, password, role_id, zone_id required",
      });
    }

    const result = await insertStaffModel(
      first_name, last_name, mobile_number, password, email, role_id, zone_id
    );
      const staff = result.rows[0];
      console.log(staff);
    // send email
     if (email) {
      await sendStaffEmail({
        email,
        first_name,
        last_name,
        password,
        staffId: staff.staff_id,
      });
    }
    return res.status(201).json({
      message: "Staff created successfully",
      staff:   result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(400).json({ message: "Mobile or email already exists" });
    }
    console.error("INSERT STAFF ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= UPDATE STAFF ================= */
export const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      first_name, last_name, mobile_number,
      email, role_id, zone_id,
    } = req.body;

    const result = await updateStaffModel(
      id, first_name, last_name, mobile_number, email, role_id, zone_id
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Staff not found" });
    }

    return res.status(200).json({
      message: "Staff updated",
      staff:   result.rows[0],
    });
  } catch (error) {
    console.error("UPDATE STAFF ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= DELETE STAFF ================= */
export const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteStaffModel(id);

    if (!result.rows.length) {
      return res.status(404).json({ message: "Staff not found" });
    }

    return res.status(200).json({ message: "Staff deleted successfully" });
  } catch (error) {
    console.error("DELETE STAFF ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};
export const getAllRoles = async (req, res) => {
  try {
    const result = await getAllRolesModel();
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("GET ROLES ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= GET ZONES ================= */
export const getAllZones = async (req, res) => {
  try {
    const result = await getAllZonesModel();
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("GET ZONES ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

// ================= STAFF LOGIN =================
export const staffLogin = async (req, res) => {
  try {
    const { staff_id, password } = req.body;

    if (!staff_id?.trim() || !password?.trim()) {
      return res.status(400).json({
        message: "Staff ID and Password required",
      });
    }

    const result = await findStaffById(staff_id);

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "Staff not found",
      });
    }

    const staff = result.rows[0];

    // Compare entered password with hashed password
    const isPasswordMatched = await bcrypt.compare(
      password,
      staff.password
    );

    if (!isPasswordMatched) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        staff_id: staff.staff_id,
        role: staff.role_name,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "8h",
      }
    );

    return res.status(200).json({
      message: "Staff login successful",
      token,
      staff: {
        staff_id: staff.staff_id,
        first_name: staff.first_name,
        role: staff.role_name,
      },
    });
  } catch (error) {
    console.error("STAFF LOGIN ERROR:", error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};


export const getStaffComplaints = async (req, res) => {
  try {
    const staff_id = req.user.staff_id;
    const result   = await getStaffComplaintsModel(staff_id);
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("STAFF COMPLAINTS ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};




/* 
  staff login
  id: 24
  password : 123456789

*/