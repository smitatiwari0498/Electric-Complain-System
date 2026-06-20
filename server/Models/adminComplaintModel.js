import dbPool from "../config/db.js";

export const getAllComplaintsAdmin = async () => {
  return dbPool.query(
    `SELECT 
      c.complaint_id,
      c.description,
      c.address,
      c.status,
      c.priority,
      c.created_at,
      c.resolved_at,
      c.updated_at,
      u.first_name || ' ' || u.last_name AS user_name,
      u.mobile_number,
      ct.category_name,
      z.zone_name
     FROM complaints c
     LEFT JOIN users u           ON c.user_id = u.user_id
     LEFT JOIN complaint_type ct ON c.category_id = ct.category_id
     LEFT JOIN zones z           ON c.zone_id = z.zone_id
     ORDER BY c.created_at DESC`
  );
};

export const updateComplaintStatusAdmin = async (id, status, isResolved) => {
  return dbPool.query(
    `UPDATE complaints 
     SET status     = $1,
         resolved_at = ${isResolved ? "NOW()" : "NULL"},
         updated_at  = NOW()
     WHERE complaint_id = $2
     RETURNING *`,
    [status, id]
  );
};

export const getStaffByZone = async (zone_id) => {
  return dbPool.query(
    `SELECT s.staff_id, s.first_name, s.last_name, s.mobile_number, s.is_available
     FROM staff s
     JOIN roles r ON s.role_id = r.role_id
     WHERE s.zone_id = $1 AND r.role_name != 'admin'`,
    [zone_id]
  );
};

export const getComplaintZone = async (complaint_id) => {
  return dbPool.query(
    `SELECT c.zone_id, u.mobile_number
     FROM complaints c
     JOIN users u ON c.user_id = u.user_id
     WHERE c.complaint_id = $1`,
    [complaint_id]
  );
};

export const assignComplaintModel = async (
  complaint_id, staff_id, assigned_by, notes
) => {
  return dbPool.query(
    `INSERT INTO complaint_assignment
      (complaint_id, staff_id, assigned_by, notes)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [complaint_id, staff_id, assigned_by, notes]
  );
};

export const getAllUsersList = () => {
  return dbPool.query(`SELECT 
  u.user_id,
  u.first_name || ' ' || u.last_name AS user_name,
  u.mobile_number,
  u.is_active,
  c.address,
  COUNT(c.complaint_id) AS total_complaints
  FROM users u
  LEFT JOIN complaints c ON u.user_id = c.user_id
  GROUP BY u.user_id, u.first_name, u.last_name, u.mobile_number, c.address
  ORDER BY total_complaints DESC;`);
}