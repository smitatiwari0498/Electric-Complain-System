import express from "express";
import {
  assignComplaint,
  getAdminComplaints,
  getStaffForComplaint,
  getUserList,
  updateComplaintStatus,
} from "../controllers/adminComplaintController.js";
import { verifyStaffToken } from "../Middleware/staffAuthMiddleware.js";
import { isAdmin } from "../Middleware/staffAuthMiddleware.js";
import { addCategory, addSubCategory, deleteSubCategory, deleteCategory, updateCategory, updateSubCategory } from "../controllers/settingControllers.js";

const router = express.Router();

// Category and Sub-category management imports
router.post("/add-category", addCategory);
router.post("/add-subcategory", addSubCategory);
router.get("/getUserList",getUserList);
router.delete("/delete-category/:id", deleteCategory);
router.delete("/delete-subcategory/:id", deleteSubCategory);

router.put("/update-category/:id", updateCategory);
router.put("/update-subcategory/:id", updateSubCategory);

router.get("/getAll",verifyStaffToken, isAdmin, getAdminComplaints);
router.put("/status/:id", verifyStaffToken, updateComplaintStatus);
router.get("/:complaint_id/staff",   verifyStaffToken, isAdmin, getStaffForComplaint);
router.post("/:complaint_id/assign", verifyStaffToken, isAdmin, assignComplaint);

export default router;