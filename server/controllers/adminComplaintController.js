import dbPool from "../config/db.js";
import {
  assignComplaintModel,
  getAllComplaintsAdmin,
  updateComplaintStatusAdmin,
  getComplaintZone,
  getStaffByZone,
  getAllUsersList,
} from "../Models/adminComplaintModel.js";

/* ================= GET ALL ================= */
export const getAdminComplaints = async (req, res) => {
  try {
    const result = await getAllComplaintsAdmin();
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("ADMIN GET ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= UPDATE STATUS ================= */
export const updateComplaintStatus = async (req, res) => {
  try {
    const { id }     = req.params;
    const { status } = req.body;

    const allowed = ["Pending", "InProgress", "Working", "Resolved", "Rejected"];
    if (!status?.trim() || !allowed.includes(status)) {
      return res.status(400).json({
        message: `Status must be one of: ${allowed.join(", ")}`,
      });
    }

    const isResolved = status === "Resolved";
    const result= await updateComplaintStatusAdmin(id, status, isResolved);
    //console.log(result.rows);
    if (!result.rows.length) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // ===== REJECTED → USER KO NOTIFICATION =====
    if (status === "Rejected") {
      const io = req.app.get("io");

      const complaintResult = await dbPool.query(
        `SELECT u.mobile_number
         FROM complaints c
         JOIN users u ON c.user_id = u.user_id
         WHERE c.complaint_id = $1`,
        [id]
      );

      const user_mobile = complaintResult.rows[0]?.mobile_number;
      const userSocket  = io.getUserSocket(user_mobile);

      if (userSocket) {
        io.to(userSocket).emit("complaint_rejected", {
          complaintId: id,
          message:     "Your complaint has been rejected.",
          status:      "Rejected",
          rejectedAt:  new Date(),
        });
      }
    }

    return res.status(200).json({
      message:   "Status updated",
      complaint: result.rows[0],
    });
  } catch (error) {
    console.error("ADMIN UPDATE ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= GET STAFF BY COMPLAINT ZONE ================= */
export const getStaffForComplaint = async (req, res) => {
  try {
    const { complaint_id } = req.params;

    const zoneResult = await getComplaintZone(complaint_id);
    console.log("Zone result:", zoneResult.rows);

    if (zoneResult.rows.length === 0) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    const zone_id = zoneResult.rows[0].zone_id;
    console.log("Zone ID:", zone_id);

    const staffResult = await getStaffByZone(zone_id);
    console.log("Staff found:", staffResult.rows);

    return res.status(200).json(staffResult.rows);
  } catch (error) {
    console.error("GET STAFF ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= ASSIGN COMPLAINT ================= */
export const assignComplaint = async (req, res) => {
  try {
    const { complaint_id }  = req.params;
    const { staff_id, notes } = req.body;

    if (!staff_id) {
      return res.status(400).json({ message: "staff_id required" });
    }

    const assigned_by = req.user.staff_id;

    const zoneResult  = await getComplaintZone(complaint_id);
    const user_mobile = zoneResult.rows[0]?.mobile_number;

    const result = await assignComplaintModel(
      complaint_id, staff_id, assigned_by, notes
    );

    await updateComplaintStatusAdmin(complaint_id, "InProgress", false);

    const io = req.app.get("io");

    // ===== USER KO NOTIFICATION =====
    const userSocket = io.getUserSocket(user_mobile);
    if (userSocket) {
      io.to(userSocket).emit("complaint_assigned", {
        complaintId: complaint_id,
        message:     "Your complaint has been assigned to a staff member.",
        status:      "InProgress",
        assignedAt:  new Date(),
      });
    }

    // ===== STAFF KO NOTIFICATION =====
    const staffResult  = await dbPool.query(
      `SELECT mobile_number FROM staff WHERE staff_id = $1`,
      [staff_id]
    );
    const staff_mobile = staffResult.rows[0]?.mobile_number;
    const staffSocket  = io.getUserSocket(String(staff_mobile));

    if (staffSocket) {
      io.to(staffSocket).emit("complaint_assigned_to_staff", {
        complaintId: complaint_id,
        message:     "A new complaint has been assigned to you.",
        assignedAt:  new Date(),
      });
    }

    return res.status(201).json({
      message:    "Complaint assigned successfully",
      assignment: result.rows[0],
    });
  } catch (error) {
    console.error("ASSIGN ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

/* ================= GET USER LIST ================= */
export const getUserList = async (req, res) => {
  try {
    const result = await getAllUsersList();
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("ADMIN GET ERROR:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};