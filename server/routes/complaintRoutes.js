// routes/complaintRoutes.js
import express from "express";
import dbPool from "../config/db.js";
import multer from "multer";
import {
  createComplaint,
  checkUser,
  getAllComplaints,
  fetchComplaintById,

} from "../controllers/complaintController.js";



const router = express.Router();



// ================= MULTER CONFIG =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ================= ROUTES =================

// Multiple file fields support
router.post(
  "/create",
  upload.fields([
    { name: "image", maxCount: 5 },
    { name: "video", maxCount: 2 }
  ]),
  createComplaint
);

router.get("/getAllComplaints", getAllComplaints);


router.post("/dashboard", checkUser);
router.get("/user-profile/:mobile", checkUser);
router.get("/:id", fetchComplaintById);
// GET user profile by mobile
// router.get("/user-profile/:mobile", async (req, res) => {
//   try {
//     const result = await dbPool.query(
//       `SELECT user_id, first_name, last_name, email, mobile_number, profile_photo,
//               (SELECT address FROM complaints WHERE user_id = u.user_id LIMIT 1) AS address
//        FROM users u WHERE mobile_number = $1`,
//       [req.params.mobile]
//     );
//     if (!result.rows.length) return res.status(404).json({ message: "Not found" });
//     return res.json(result.rows[0]);
//   } catch (err) {
//     return res.status(500).json({ message: "Server Error" });
//   }
// });

// UPDATE user profile by mobile
router.put("/user-profile/:mobile", async (req, res) => {
  try {
    const { first_name, last_name, email, address  } = req.body;
    await dbPool.query(
      `UPDATE users SET first_name=$1, last_name=$2, email=$3 WHERE mobile_number=$4`,
      [first_name, last_name, email, req.params.mobile]
    );
    return res.json({ message: "Profile updated" });
  } catch (err) {
    return res.status(500).json({ message: "Server Error" });
  }
});

router.get("/zones", async (req, res) => {
  try {
    const result = await dbPool.query(
      `SELECT zone_id, zone_name FROM zones ORDER BY zone_name ASC`
    );
    return res.json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
});
export default router;