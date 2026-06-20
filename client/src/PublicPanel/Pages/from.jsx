import axios from "axios";
import { useState, useRef, useEffect } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const OTP_LENGTH = 6;

/* ================= USER LOGIN ================= */
const UserLogin = ({ setIsLoggedIn }) => {
 

  const [currentStep, setCurrentStep] = useState("phone");
  const [message, setMessage] = useState("");
  // User login state
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [phoneError, setPhoneError] = useState("");
  const [otpError, setOtpError] = useState("");
  // Navigation
  const navigate = useNavigate();
  // OTP extra state
  const [otpTimer, setOtpTimer] = useState(100);
  const [isResending, setIsResending] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const otpInputsRef = useRef([]);

useEffect(() => {
    if (otpTimer <= 0) {
      setIsResending(true)
      return
    }
    const interval = setInterval(() => {
      setOtpTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [otpTimer]);

  // ---------------- User Logic ----------------

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhoneNumber(value);

    if (value && value.length !== 10) {
      setPhoneError("phone number must be 10 digits");
    } else {
      setPhoneError("");
    }
  };

 

  const handleOtpInputChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otpDigits];
    updatedOtp[index] = value;
    setOtpDigits(updatedOtp);

    if (value && index < OTP_LENGTH - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }

    if (!value && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }

    if (otpError) setOtpError("");
  };




  const handleVerifyOtp = async () => {
     let res;
    try {
      setLoading(true);
      setMessage("Verifying OTP...");
      console.log("Handel Varify"+otpDigits.toString().replace(/,/g, ""))
      res= await axios.post(
        "http://localhost:5000/api/verify-otp",
        {
          phone: `+91${phoneNumber}`,
          otp: otpDigits.toString().replace(/,/g, ""),
        }
      );
      // Save Token
      localStorage.setItem("token", res.data.token);
      setMessage(res.message);
      console.log(res)
      setSuccessMessage(res.message)
      // Redirect to Dashboard
      setIsLoggedIn(true)
      navigate("/dashboard", { replace: true });

    } catch (err) {
      setMessage(err.message);
       setSuccessMessage("Invalid Otp")
      
    } finally {
      setLoading(false);
    }
  };

  /* ================= Other Actions ================= */
  const handleChangeNumber = () => {
    setCurrentStep("phone");
    setphoneNumber("");
    setOtpValues(Array(OTP_LENGTH).fill(""));
    setphoneError("");
    setOtpError("");
    setSuccessMessage("");
  };


   const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (pasted.length !== OTP_LENGTH) return;

    setOtpDigits(pasted.split(""));
    otpInputsRef.current[OTP_LENGTH - 1]?.focus();
  };

 const handleRequestOtp = async () => {

    console.log("hey")
    setIsResending(false)
    setOtpTimer(300)
    if (phoneNumber.length !== 10) {
      setPhoneError("Mobile number must be 10 digits");
      return;
    }
   
     const res = await axios.post(
        "http://127.0.0.1:5000/api/send-otp",
        {
          phone: `+91${phoneNumber}`,
        }
      );
      console.log(res.data);
    setCurrentStep("otp");
    setSuccessMessage("");
  };

  return (
    <>
      {currentStep === "phone" && (
        <>
          <label className="text-sm font-semibold mb-2">phone Number</label>

          <div className="flex items-center border border-slate-300 rounded-lg px-3 py-3 focus-within:ring-2 focus-within:ring-blue-500">
            <span className="flex items-center gap-2 mr-2 text-sm font-medium text-slate-600">
              <span className="text-lg">🇮🇳</span>
              <span>+91</span>
            </span>

            <input
              type="tel"
              maxLength={10}
              value={phoneNumber}
              onChange={handlePhoneChange}
              placeholder="Enter phone number"
              className="w-full outline-none text-sm font-semibold"
            />
          </div>

          {phoneError && (
            <p className="text-red-500 text-xs mt-1">{phoneError}</p>
          )}

          <button
            type="button"
            onClick={handleRequestOtp}
            disabled={phoneNumber.length !== 10}
            className="w-full mt-4 py-3 rounded-lg text-sm font-bold bg-blue-600 text-white disabled:opacity-60"
          >
            Get OTP
          </button>
        </>
      )}

      {currentStep === "otp" && (
        <>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            OTP Verification
          </h1>

          <button
            type="button"
            onClick={handleChangeNumber}
            className="text-sm font-bold text-blue-600 mb-4"
          >
            ← Change phone number
          </button>

          <div
            className="flex justify-between gap-2 mb-4"
            onPaste={handleOtpPaste}
          >
            {otpDigits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (otpInputsRef.current[index] = el)}
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpInputChange(e.target.value, index)}
                className="w-12 h-12 border border-slate-300 rounded-xl text-center text-lg font-bold"
              />
            ))}
          </div>

          { !(isResending) ? (
                <p>
                  Resend OTP in {Math.floor(otpTimer / 60)}:
                  {(otpTimer % 60).toString().padStart(2, "0")}
                </p>
              ) : (
                <p className="text-gray-400 mb-4" onClick={handleRequestOtp}>Didn't receive OTP? <span className="text-blue-600 font-bold cursor-pointer">Resend OTP</span></p>
              )}

          {otpError && (
            <p className="text-red-500 text-xs mb-2">{otpError}</p>
          )}

          <button
            type="button"
            onClick={handleVerifyOtp}
            className="w-full py-3 rounded-lg text-sm font-bold bg-green-600 text-white"
          >
            Verify & Login
          </button>

          {successMessage && (
            <p className="text-green-600 text-sm font-bold mt-4">
              {successMessage}
            </p>
          )}
        </>
      )}
    </>
  );
};

export default UserLogin;