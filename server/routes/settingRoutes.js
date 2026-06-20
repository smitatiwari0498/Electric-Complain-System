import express from "express";
import {
  addCategory,
  addSubCategory,
  deleteCategory,
  deleteSubCategory,
  getCategories,
  getSubCategories,
  updateCategory,
  updateSubCategory,
} from "../controllers/settingControllers.js";

const settingrouter = express.Router();

//get

settingrouter.get("/categories", getCategories);
settingrouter.get("/sub-categories/:categoryId", getSubCategories);

// ADD
settingrouter.post("/add-category", addCategory);
settingrouter.post("/add-subcategory", addSubCategory);

// DELETE
settingrouter.delete("/category/:id", deleteCategory);
settingrouter.delete("/subcategory/:id", deleteSubCategory);

// UPDATE
settingrouter.put("/category/:id", updateCategory);
settingrouter.put("/subcategory/:id", updateSubCategory);

export default settingrouter;