// ===================== settingController.js =====================

import pool from "../config/db.js";
import {
  deleteCategoryWithChildren,
  updateCategoryModel,
  updateSubCategoryModel,
  createSubCategoryModel,
  getSubCatsByCategoryId,
  getAllCategories,
} from "../Models/settingModels.js";

/* ================= ADD CATEGORY ================= */
export const addCategory = async (req, res) => {
  const { category_name, category_description } = req.body;

  if (!category_name?.trim()) {
    return res.status(400).json({ message: "Category name is required" });
  }

  try {
    const query = `
      INSERT INTO complaint_type (category_name, category_description)
      VALUES ($1, $2)
      RETURNING *
    `;

    const values = [category_name.trim(), category_description || null];
    const { rows } = await pool.query(query, values);

    return res.status(201).json(rows[0]);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(400).json({ message: "Category already exists" });
    }

    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/* ================= ADD SUB-CATEGORY ================= */
export const addSubCategory = async (req, res) => {
  try {
    const {
      category_id,
      subcat_name,
      subcat_description,
      estimated_time,
    } = req.body;

    // Validation
    if (!category_id || !subcat_name) {
      return res.status(400).json({
        message: "Category ID and Subcategory name are required",
      });
    }

    // Convert minutes → PostgreSQL interval
    const formattedTime = estimated_time
      ? `${Number(estimated_time)} minutes`
      : null;

    const newSubCategory = await createSubCategoryModel({
      category_id,
      subcat_name: subcat_name.trim(),
      subcat_description: subcat_description || null,
      estimated_time: formattedTime,
    });

    return res.status(201).json({
      message: "Subcategory created successfully",
      data: newSubCategory,
    });
  } catch (error) {
    console.error("Add SubCategory Error:", error);

    if (error.code === "23503") {
      return res.status(400).json({
        message: "Invalid category_id (foreign key error)",
      });
    }

    if (error.code === "23505") {
      return res.status(400).json({
        message: "Subcategory already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


/* ================= DELETE SUB-CATEGORY ================= */
export const deleteSubCategory = async (req, res) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;

    await client.query("BEGIN");

    const result = await client.query(
      "DELETE FROM subcategory_type WHERE subcat_id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Sub-category not found" });
    }

    await client.query("COMMIT");

    return res.status(200).json({
      message: "Sub-category deleted successfully",
    });
  } catch (error) {
    await client.query("ROLLBACK");
    return res.status(500).json({ message: error.message });
  } finally {
    client.release();
  }
};


/* ================= DELETE CATEGORY ================= */
export const deleteCategory = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      "DELETE FROM subcategory_type WHERE category_id = $1",
      [id]
    );

    const result = await pool.query(
      "DELETE FROM complaint_type WHERE category_id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Category not found" });
    }

    return res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
  console.error(error); // 👈 actual error dega
  return res.status(500).json({ message: error.message });
}
};


/* ================= UPDATE CATEGORY ================= */
export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name, category_name, description } = req.body;

  const finalName = name || category_name;

  try {
    const result = await updateCategoryModel({
      id,
      name: finalName,
      description,
    });

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Category not found" });
    }

    return res.status(200).json({
      message: "Category updated successfully",
      category: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res
        .status(400)
        .json({ message: "Category name already exists" });
    }

    return res.status(500).json({ message: "Internal Server Error" });
  }
};


/* ================= UPDATE SUB-CATEGORY ================= */
export const updateSubCategory = async (req, res) => {
  const { id } = req.params;

  const {
    category_id,
    name,
    subcat_name,
    description,
    subcat_description,
    estimated_time,
  } = req.body;

  const finalName = name || subcat_name;
  const finalDescription = description || subcat_description;

  try {
    const result = await updateSubCategoryModel({
      id,
      category_id,
      name: finalName,
      description: finalDescription,
      estimated_time,
    });

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Sub-category not found" });
    }

    return res.status(200).json({
      message: "Sub-category updated successfully",
      subCategory: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res
        .status(400)
        .json({ message: "Sub-category name already exists" });
    }

    if (error.code === "23503") {
      return res.status(400).json({ message: "Invalid category selected" });
    }

    return res.status(500).json({ message: "Internal Server Error" });
  }
};


/* ================= CATEGORY FETCHING ================= */
export const getCategories = async (req, res) => {
//console.log("Fetching categories...");
  try {
    const result = await getAllCategories();
   // console.log("Categories fetched:", result.rows);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ message: "Error fetching categories" });
  }
};


export const getSubCategories = async (req, res) => {
  try {
    const categoryId = parseInt(req.params.categoryId, 10);
  
   //console.log("Fetching subcategories for category ID:", categoryId);
    if (isNaN(categoryId)) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    const result = await getSubCatsByCategoryId(categoryId);

    return res.status(200).json(result.rows);
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching sub-categories",
      error: error.message,
    });
  }
};
