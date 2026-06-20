import jwt from "jsonwebtoken";
import { sendOtpService, verifyOtpService } from "../services/otpservices.js";

// ================= SEND OTP =================
const sendOtp = async (req, res) => {
  try {
    let { phone } = req.body;

    // normalize phone
    phone = phone?.toString().trim();

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: "Phone required",
      });
    }

    await sendOtpService(phone);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });

  } catch (err) {
    console.error("Send OTP Error:", err);

    return res.status(500).json({
      success: false,
      message: "OTP send failed",
    });
  }
};

// ================= VERIFY OTP =================
const verifyOtp = async (req, res) => {
  try {
    let { phone, otp } = req.body;

    // normalize inputs
    phone = phone?.toString().trim();
    otp = otp?.toString().trim();

    if (!phone || !otp) {
      return res.status(400).json({
        success: false,
        message: "Phone and OTP required",
      });
    }

    // ensure OTP is clean numeric string (important fix)
    if (!/^\d{4,6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP format",
      });
    }

    const result = await verifyOtpService(phone, otp);

    if (!result || result.success !== true) {
      return res.status(400).json({
        success: false,
        message: result?.message || "Invalid OTP",
      });
    }

    const token = jwt.sign(
      { phone },
      process.env.JWT_SECRET || "dev_secret",
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: { phone },
    });

  } catch (err) {
    console.error("Verify OTP Error:", err);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export { sendOtp, verifyOtp };