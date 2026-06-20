import express from "express";
import dbPool from "../config/db.js"; // ← ADD
import {
  adminLogin,
  getStaffProfile,
  getAllStaff,
  insertStaff,
  updateStaff,
  deleteStaff,
  getAllRoles,
  getAllZones,
  staffLogin,
  getStaffComplaints,
} from "../Controllers/staffController.js";
import { verifyStaffToken, isAdmin } from "../Middleware/staffAuthMiddleware.js";

const router = express.Router();

router.get("/roles",            verifyStaffToken, isAdmin, getAllRoles);
router.get("/zones",            verifyStaffToken, isAdmin, getAllZones);
router.post("/admin/login",     adminLogin);
router.get("/getAll",           verifyStaffToken, isAdmin, getAllStaff);
router.post("/insert",          verifyStaffToken, isAdmin, insertStaff);
router.post("/staff/login",     staffLogin);
router.get("/staff-complaints", verifyStaffToken, getStaffComplaints);

// ← DETAIL ROUTE — dbPool ab available hai
router.get("/detail/:id", verifyStaffToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await dbPool.query(
      `SELECT s.staff_id, s.first_name, s.last_name, s.mobile_number,
              s.email,
              r.role_name, z.zone_name
       FROM staff s
       JOIN roles r ON s.role_id = r.role_id
       LEFT JOIN zones z ON s.zone_id = z.zone_id
       WHERE s.staff_id = $1`,
      [id]
    );
    if (!result.rows.length) return res.status(404).json({ message: "Not found" });
    return res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
});
router.patch("/update-profile/:id", verifyStaffToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, mobile_number, email } = req.body;

    await dbPool.query(
      `UPDATE staff 
       SET first_name    = $1,
           last_name     = $2,
           mobile_number = $3,
           email         = $4
       WHERE staff_id = $5`,
      [first_name, last_name, mobile_number, email, id]
    );

    return res.json({ message: "Profile updated" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
});
router.put("/:id",    verifyStaffToken, isAdmin, updateStaff);
router.delete("/:id", verifyStaffToken, isAdmin, deleteStaff);

export default router;