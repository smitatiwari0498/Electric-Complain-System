// components/ContactForm.jsx
import { useState } from "react";
import { FaUser, FaPhoneAlt, FaEnvelope, FaPen } from "react-icons/fa";

const fieldWrapperClass = "relative w-full pt-3";
const iconClass =
  "absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 text-sm";

const inputBaseClass =
  "peer w-full border-0 border-b bg-transparent pl-6 pr-1 py-2 text-sm focus:outline-none text-[14px]";

const labelBaseClass =
  "absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none transition-all duration-200 peer-focus:-top-1 peer-focus:text-xs peer-focus:text-blue-600 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm";

const errorTextClass = "text-xs text-red-600 mt-1";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleNameChange = (e) => {
    let value = e.target.value;
    value = value.replace(/[^a-zA-Z ]/g, "");
    value = value.replace(/\s{2,}/g, " ");
    value = value.replace(/\b\w/g, (char) => char.toUpperCase());
    setFormData({ ...formData, name: value });
  };

  const handleMobileChange = (e) => {
    setFormData({
      ...formData,
      mobile: e.target.value.replace(/\D/g, ""),
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!/^[A-Z][a-z]+( [A-Z][a-z]+)?$/.test(formData.name.trim())) {
      newErrors.name =
        "Only letters allowed. First letter capital. One space allowed.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[0-9]+$/.test(formData.mobile)) {
      newErrors.mobile = "Only digits allowed.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validateForm();
  };

  const getBorderClass = (field) =>
    errors[field]
      ? "border-red-500 focus:border-red-500"
      : "border-gray-300 focus:border-blue-600";

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-8">
      <h2 className="text-2xl font-semibold mb-8 text-gray-800">
        Send Us a Message
      </h2>

      <form className="grid gap-8 w-full" onSubmit={handleSubmit}>
        <div className={fieldWrapperClass}>
          <FaUser className={iconClass} />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleNameChange}
            placeholder=" "
            className={`${inputBaseClass} ${getBorderClass("name")}`}
          />
          <label className={labelBaseClass}>Full Name</label>
          {errors.name && <p className={errorTextClass}>{errors.name}</p>}
        </div>

        <div className={fieldWrapperClass}>
          <FaEnvelope className={iconClass} />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder=" "
            className={`${inputBaseClass} ${getBorderClass("email")}`}
          />
          <label className={labelBaseClass}>Email Address</label>
          {errors.email && <p className={errorTextClass}>{errors.email}</p>}
        </div>

        <div className={fieldWrapperClass}>
          <FaPhoneAlt className={iconClass} />
          <input
            maxLength={"10"}
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleMobileChange}
            placeholder=" "
            className={`${inputBaseClass} ${getBorderClass("mobile")}`}
          />
          <label className={labelBaseClass}>Mobile Number</label>
          {errors.mobile && <p className={errorTextClass}>{errors.mobile}</p>}
        </div>

        <div className="relative w-full pt-4">
          <FaPen className="absolute left-0 top-6 text-gray-400 text-sm" />
          <textarea
            rows="6"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder=" "
            className={`${inputBaseClass} resize-none pl-6 border-gray-300 focus:border-blue-600`}
          />
          <label className="absolute left-6 top-6 text-gray-400 text-sm pointer-events-none transition-all duration-200 peer-focus:-top-1 peer-focus:text-xs peer-focus:text-blue-600 peer-placeholder-shown:top-6 peer-placeholder-shown:text-sm">
            Your Message
          </label>
        </div>

        <button
          type="submit"
          className="w-fit bg-blue-700 text-white px-6 py-2 rounded shadow-md hover:bg-blue-800 hover:shadow-lg transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
