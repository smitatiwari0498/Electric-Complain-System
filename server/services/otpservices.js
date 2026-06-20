import pool from "../config/db.js";
import { messages } from "../config/twilio.js";

/* ================= HELPER: FORMAT PHONE ================= */
const formatPhone = (phone) => {
  let cleaned = phone.replace(/\D/g, "");

  //Always take last 10 digits
  cleaned = cleaned.slice(-10);

  // Always return +91 format
  return "+91" + cleaned;
};

/* ================= SEND OTP ================= */
export const sendOtpService = async (phone) => {
  try {
    const formattedPhone = formatPhone(phone);

    const otp_code = Math.floor(100000 + Math.random() * 900000);
    const expires = new Date(Date.now() + 5 * 60 * 1000);

    // Delete old OTP
    await pool.query(
      "DELETE FROM otp_verification WHERE mobile_number = $1",
      [formattedPhone]
    );

    //Insert new OTP
    await pool.query(
      `INSERT INTO otp_verification 
       (mobile_number, otp_code, expires_at, attempt_count) 
       VALUES ($1, $2, $3, 0)`,
      [formattedPhone, otp_code, expires]
    );

    // Send SMS
    await messages.create({
      body: `Your OTP is ${otp_code}. Valid for 5 minutes.`,
      from: process.env.TWILIO_PHONE,
      to: formattedPhone,
    });

    console.log("OTP SENT:", otp_code, "PHONE:", formattedPhone);

    return { success: true };

  } catch (error) {
    console.error("Send OTP Service Error:", error);
    throw error;
  }
};

/* ================= VERIFY OTP ================= */
export const verifyOtpService = async (phone, otp) => {
  try {
    const formattedPhone = formatPhone(phone);

    const result = await pool.query(
      "SELECT * FROM otp_verification WHERE mobile_number = $1",
      [formattedPhone]
    );

    if (result.rows.length === 0) {
      return { success: false, message: "OTP expired or not found" };
    }

    const record = result.rows[0];

    //  Expiry check
    if (Date.now() > new Date(record.expires_at).getTime()) {
      await pool.query(
        "DELETE FROM otp_verification WHERE mobile_number = $1",
        [formattedPhone]
      );
      return { success: false, message: "OTP expired" };
    }

    //  Attempt limit
    if ((record.attempt_count || 0) >= 3) {
      return {
        success: false,
        message: "Too many attempts. Try again later.",
      };
    }

    //  Normalize OTP 
    if (String(otp).trim() !== String(record.otp_code).trim()) {
      await pool.query(
        `UPDATE otp_verification 
         SET attempt_count = attempt_count + 1 
         WHERE mobile_number = $1`,
        [formattedPhone]
      );

      return { success: false, message: "Invalid OTP" };
    }

    //  Correct OTP → delete
    await pool.query(
      "DELETE FROM otp_verification WHERE mobile_number = $1",
      [formattedPhone]
    );

    return { success: true, message: "OTP verified" };

  } catch (error) {
    console.error("Verify OTP Service Error:", error);
    throw error;
  }
};