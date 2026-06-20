// ===================== settingModels.js =====================

import pool from "../config/db.js";

/* ================= DELETE CATEGORY WITH CHILDREN ================= */
/* export const deleteCategoryWithChildren = async (categoryId) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // delete all subcategories of this category
    await client.query(
      "DELETE FROM subcategory_type WHERE category_id = $1",
      [categoryId]
    );

    // delete category
    const result = await client.query(
      "DELETE FROM complaint_type WHERE category_id = $1 RETURNING *",
      [categoryId]
    );

    if (result.rowCount === 0) {
      await client.query("ROLLBACK");
      return result;
    }

    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}; */


/* ================= DELETE CATEGORY WITH CHILDREN ================= */
export const deleteCategoryWithChildren = async (categoryId) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // delete subcategories first
    await client.query(
      "DELETE FROM subcategory_type WHERE category_id = $1",
      [categoryId]
    );

    // correct table name
    const result = await client.query(
      "DELETE FROM category_type WHERE category_id = $1 RETURNING *",
      [categoryId]
    );

    if (result.rowCount === 0) {
      await client.query("ROLLBACK");
      return result;
    }

    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Delete Category Error:", error); // 🔥 add this
    throw error;
  } finally {
    client.release();
  }
};


/* ================= UPDATE CATEGORY ================= */
export const updateCategoryModel = async ({ id, name, description }) => {
  const query = `
    UPDATE complaint_type
    SET category_name = $1,
        category_description = $2
    WHERE category_id = $3
    RETURNING *;
  `;

  const values = [name, description, id];
  return pool.query(query, values);
};


/* ================= UPDATE SUB-CATEGORY ================= */
export const updateSubCategoryModel = async ({
  id,
  category_id,
  name,
  description,
  estimated_time,
}) => {
  const intervalValue = estimated_time || null;

  const query = `
    UPDATE subcategory_type
    SET category_id = $1,
        subcat_name = $2,
        subcat_description = $3,
        estimated_time = $4::interval
    WHERE subcat_id = $5
    RETURNING *;
  `;

  const values = [
    category_id,
    name,
    description,
    intervalValue,
    id,
  ];

  return pool.query(query, values);
};



// Insert Sub Category
export const createSubCategoryModel = async (data) => {
  const {
    category_id,
    subcat_name,
    subcat_description,
    estimated_time,
  } = data;

  const query = `
    INSERT INTO subcategory_type
    (category_id, subcat_name, subcat_description, estimated_time)
    VALUES ($1, $2, $3, $4::interval)
    RETURNING *
  `;

  const values = [
    category_id,
    subcat_name,
    subcat_description,
    estimated_time,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};


export const getAllCategories = () => {
  return pool.query("SELECT * FROM complaint_type ORDER BY category_name ASC;");
};


export const getSubCatsByCategoryId = (categoryId) => {
  return pool.query(
    "SELECT * FROM subcategory_type WHERE category_id = $1 ORDER BY subcat_name ASC",
    [categoryId]
  );
};
