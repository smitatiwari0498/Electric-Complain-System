import dbPool from "../config/db.js";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
export const findAdmin = async () => {
  return dbPool.query(
    `SELECT s.*, r.role_name 
     FROM staff s 
     JOIN roles r ON s.role_id = r.role_id 
     WHERE r.role_name = 'admin' 
     LIMIT 1`
  );
};
// ================= FIND STAFF BY ID =================
export const findStaffById = async (staffId) => {
  return dbPool.query(
    `SELECT s.*, r.role_name
     FROM staff s
     JOIN roles r ON s.role_id = r.role_id
     WHERE s.staff_id = $1`,
    [staffId]
  );
};
export const getAllStaffModel = async () => {
  return dbPool.query(
    `SELECT 
      s.staff_id,
      s.first_name,
      s.last_name,
      s.mobile_number,
      s.email,
      s.rating,
      s.is_available,
      s.created_at,
      s.role_id,
      s.zone_id,
      r.role_name,
      z.zone_name
     FROM staff s
     JOIN roles r ON s.role_id = r.role_id
     LEFT JOIN zones z ON s.zone_id = z.zone_id
     ORDER BY s.created_at DESC`
  );
};

export const insertStaffModel = async (
  first_name, last_name, mobile_number, password, email, role_id, zone_id
) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  return dbPool.query(
    `INSERT INTO staff 
      (first_name, last_name, mobile_number, password, email, role_id, zone_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING staff_id, first_name, last_name, mobile_number, email, role_id, zone_id, created_at`,
    [first_name, last_name, mobile_number, hashedPassword, email, role_id, zone_id]
  );
};


export const sendStaffEmail = async ({ email, first_name,last_name, password,    }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "faijanansari533@gmail.com",
        pass: "ekwm xwgz tkhg krhk",
      },
    });

    const mailOptions = {
      from: "faijanansari533@gmail.com",
      to: email,
      subject: "Your Account Created",
      html: `
       <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">

  <table align="center" width="600" style="background-color: #ffffff; margin-top: 30px; padding: 20px; border-radius: 8px;">
   
    <tr>
      <td style="text-align: center; padding-bottom: 20px;">
        <h2 style="margin: 0; color: #333;">Staff Account Created</h2>
      </td>
    </tr>

    <tr>
      <td style="color: #555; font-size: 14px;">
        <p>Dear <strong>${first_name} &nbsp;${last_name}  </strong>,</p>

        <p>Your staff account has been successfully created. Please find your login details below:</p>

        <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse: collapse; margin: 15px 0;">
          <tr>
            <td style="border: 1px solid #ddd;"><strong>Staff ID</strong></td>
            <td style="border: 1px solid #ddd;">${staffId}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd;"><strong>Staff Name</strong></td>
            <td style="border: 1px solid #ddd;">${first_name} &nbsp;${last_name}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd;"><strong>Password</strong></td>
            <td style="border: 1px solid #ddd;">${password}</td>
          </tr>
        </table>

        <p style="color: #d9534f;"><strong>Note:</strong> Please change your password after first login for security reasons.</p>

        <p>If you face any issues, please contact the IT support team.</p>

        <p>Regards,<br>
        <strong>[Your Company/Organization Name]</strong></p>
      </td>
    </tr>

  </table>

</body>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (err) {
    console.log("EMAIL ERROR:", err);
  }
};
export const deleteStaffModel = async (staff_id) => {
  return dbPool.query(
    `DELETE FROM staff WHERE staff_id = $1 RETURNING *`,
    [staff_id]
  );
};

export const updateStaffModel = async (
  staff_id, first_name, last_name, mobile_number, email, role_id, zone_id
) => {
  return dbPool.query(
    `UPDATE staff 
     SET first_name    = $1,
         last_name     = $2,
         mobile_number = $3,
         email         = $4,
         role_id       = $5,
         zone_id       = $6
     WHERE staff_id = $7
     RETURNING staff_id, first_name, last_name, mobile_number, email, role_id, zone_id`,
    [first_name, last_name, mobile_number, email, role_id, zone_id, staff_id]
  );
};
export const getAllRolesModel = async () => {
  return dbPool.query(`SELECT role_id, role_name FROM roles ORDER BY role_id`);
};

export const getAllZonesModel = async () => {
  return dbPool.query(`SELECT zone_id, zone_name FROM zones ORDER BY zone_id`);
};

export const getStaffComplaintsModel = async (staff_id) => {
  console.log("MODEL HIT");

  return dbPool.query(
    `SELECT 
      c.complaint_id,
      c.description,
      c.address,
      c.status,
      c.priority,
      c.created_at,
      c.resolved_at,
      u.first_name || ' ' || u.last_name AS user_name,
      u.mobile_number,
      ct.category_name,    
      z.zone_name
     FROM complaint_assignment ca
     JOIN complaints c ON ca.complaint_id = c.complaint_id
     JOIN users u ON c.user_id = u.user_id
     JOIN complaint_type ct ON c.category_id = ct.category_id
     JOIN zones z ON c.zone_id = z.zone_id
     WHERE ca.staff_id = $1
     ORDER BY c.created_at DESC`,
    [staff_id]
  );
};