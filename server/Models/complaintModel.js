import pool from "../config/db.js";

/* ===== FIND USER (FIXED) ===== */
export const findUser = (mobile) => {
 return pool.query(
  `SELECT 
      u.user_id,
      u.first_name,
      u.last_name,
      u.mobile_number,
      u.email,
      c.address
   FROM users u
   INNER JOIN complaints c
      ON u.user_id = c.user_id
   WHERE u.mobile_number = $1`,
  [mobile.trim()]
);
};

/* ===== CREATE USER ===== */
export const createUser = (firstName, lastName, mobile, email) => {
  return pool.query(
    `INSERT INTO users (first_name, last_name, mobile_number, email)
     VALUES ($1,$2,$3,$4)
     RETURNING *`,
    [
      firstName.trim(),
      lastName?.trim() || null,
      mobile.trim(),
      email?.trim() || null,
    ]
  );
};

/* ===== UPDATE USER ===== */
export const updateUser = (firstName, lastName, email, mobile) => {
  return pool.query(
    `UPDATE users
     SET first_name = $1,
         last_name = $2,
         email = $3
     WHERE mobile_number = $4
     RETURNING *`,
    [
      firstName.trim(),
      lastName?.trim() || null,
      email?.trim() || null,
      mobile.trim(),
    ]
  );
};

/* ===== GET TYPE ===== */
export const getComplaintType = (type_name) => {
  return pool.query(
    `SELECT category_id,category_description
     FROM complaint_type
     WHERE LOWER(TRIM(category_name)) = LOWER(TRIM($1))`,
    [type_name.trim()]
  );
};

/* ===== GET ZONE ===== */
export const getZone = (zone_name) => {
  return pool.query(
    `SELECT zone_id
     FROM zones
     WHERE LOWER(TRIM(zone_name)) = LOWER(TRIM($1))`,
    [zone_name.trim()]
  );
};

/* ===== DUPLICATE CHECK ===== */
export const checkDuplicate = (userId, category_id) => {
  return pool.query(
    `SELECT complaint_id
     FROM complaints
     WHERE user_id = $1
       AND category_id = $2
       AND DATE(created_at) = CURRENT_DATE`,
    [userId, category_id]
  );
};

/* ===== INSERT COMPLAINT ===== */
export const insertComplaint = (
  userId,
  category_id,
  sub_category_id,
  zone_id,
  address,
  description,
  priority,
  resolvedAt
) => {
  return pool.query(
    `INSERT INTO complaints
     (
       user_id,
       category_id,
       sub_category_id,
       zone_id,
       address,
       description,
       priority,
       resolved_at
     )
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING *`,
    [
      userId,
      category_id,
      sub_category_id,
      zone_id,
      address || null,
      description || null,
      priority || "Medium",
      resolvedAt,
    ]
  );
};


/* ===== GET ALL COMPLAINTS (UPDATED for Admin Dashboard) ===== */
export const getAllComplaintsModel = () => {
  return pool.query(`
SELECT
c.complaint_id,
c.address,
c.description,
c.priority,
c.status,
c.created_at,
c.resolved_at,


  u.first_name,
  u.last_name,
  u.mobile_number,

  cat.category_name AS category_name,

  sc.subcat_name AS sub_category_name,
  sc.estimated_time,

  z.zone_name

FROM complaints c

INNER JOIN users u
  ON c.user_id = u.user_id

INNER JOIN complaint_type cat
  ON c.category_id = cat.category_id

INNER JOIN subcategory_type sc
  ON c.sub_category_id = sc.subcat_id

INNER JOIN zones z
  ON c.zone_id = z.zone_id

ORDER BY c.complaint_id DESC


`);
};

export const getComplaintById = (id) => {
  return pool.query(
    `
    SELECT 
      c.complaint_id,
      c.address,
      c.description,
      c.priority,
      c.status,
      c.created_at,
      c.resolved_at,

      u.first_name,
      u.last_name,
      u.mobile_number,

      ct.category_name,

      z.zone_name

    FROM complaints c

    JOIN users u 
    ON c.user_id = u.user_id

    JOIN complaint_type ct 
    ON c.category_id = ct.category_id

    JOIN zones z 
    ON c.zone_id = z.zone_id

    WHERE c.complaint_id = $1
    `,
    [id]
  );
};

