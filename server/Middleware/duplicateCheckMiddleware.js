import pool from "../config/db.js";

export const checkDuplicateComplaint = async (req, res, next) => {
  try {
    const { type_name } = req.body;
    const userId = Number(req.user?.id);

    if (!type_name?.trim() || !userId || isNaN(userId)) {
      return res.status(400).json({
        message: "Valid User ID and type_name are required"
      });
    }

    const result = await pool.query(
      `SELECT * FROM complaints
       WHERE user_id = $1 
       AND LOWER(type_name) = LOWER($2)
       AND DATE(created_at) = CURRENT_DATE`,
      [userId, type_name.trim()]
    );

    if (result.rows.length > 0) {
      return res.status(400).json({
        message: "You have already submitted this complaint type today."
      });
    }

    next();
  } catch (error) {
    console.error("Duplicate Check Error:", error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};