import jwt from "jsonwebtoken";

import {
  findUser,
  createUser,
  getComplaintType,
  getZone,
  checkDuplicate,
  insertComplaint,
  getAllComplaintsModel,
  getComplaintById
} from "../Models/complaintModel.js";



/* ================= CREATE COMPLAINT ================= */
export const createComplaint = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      mobile_number,
      email,
      zone_name,
      address,
      category_id,
      sub_category_id,
      description,
      priority,
    } = req.body;

    /* VALIDATION */
    if (
      !firstName?.trim() ||
      !mobile_number?.trim() ||
      !zone_name?.trim() ||
      !category_id ||
      !sub_category_id
    ) {
      return res.status(400).json({
        message:
          "First Name, Mobile, Zone, Category and Sub Category are required",
      });
    }

    /* USER */
    let userResult = await findUser(mobile_number);
    let user;

    if (userResult.rows.length === 0) {
      const newUser = await createUser(
        firstName,
        lastName,
        mobile_number,
        email
      );
      user = newUser.rows[0];
    } else {
      user = userResult.rows[0];
    }

    const userId = Number(user.user_id);

    /* ZONE */
    const zoneResult = await getZone(zone_name);

    if (zoneResult.rows.length === 0) {
      return res.status(400).json({
        message: "Invalid Zone",
      });
    }

    const zone_id = zoneResult.rows[0].zone_id;

    /* DUPLICATE CHECK */
    const duplicateCheck = await checkDuplicate(
      userId,
      sub_category_id
    );

    if (duplicateCheck.rows.length > 0) {
      return res.status(400).json({
        message: "You already submitted this complaint today",
      });
    }

    /* INSERT */
    const complaintResult = await insertComplaint(
      userId,
      category_id,
      sub_category_id,
      zone_id,
      address,
      description,
      priority,
      null
    );

    return res.status(201).json({
      message: "Complaint created successfully",
      complaint: complaintResult.rows[0],
    });
  } catch (error) {
    console.error("CREATE ERROR:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const checkUser = async (req, res) => {
  console.log(req.params);
  const { mobile } = req.params;

  const result = await findUser(mobile);

  if (result.rows.length > 0) {
    return res.json({ exists: true, user: result.rows[0] });
  }

  return res.json({ exists: false });
};



export const getAllComplaints = async (req, res) => {
try {
const result = await getAllComplaintsModel();


return res.status(200).json({
  success: true,
  count: result.rows.length,
  complaints: result.rows,
});


} catch (error) {
console.error("GET ALL COMPLAINTS ERROR:", error);


return res.status(500).json({
  success: false,
  message: "",
});
}
};

export const fetchComplaintById = async (req, res) => {
  try {

    const rawId = req.params.id;

    // CLEAN ID (handles CMP-71, " 71 ", etc.)
    const id = Number(rawId.toString().replace("CMP-", "").trim());

    if (isNaN(id)) {
      return res.status(400).json({
        message: "Invalid Complaint ID",
      });
    }

    const result = await getComplaintById(id);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    return res.status(200).json({
      complaint: result.rows[0],
    });

  } catch (error) {
    console.error("TRACK ERROR:", error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};



