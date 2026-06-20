import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { servicesData } from "../../assets/servicesData.js";
import {
  validateName,
  validateMobile,
  validateEmail,
} from "../Components/UserDashBoard/Complain/Utils/validation.js";

const API_KEY = "15f6a8a85064408e87306a4b054ffbb6";

const ComplaintForm = ({ refreshList }) => {
  const initialFormState = {
    firstName: "",
    lastName: "",
    mobile_number: "",
    email: "",
    zone_name: "",
    address: "",
    location: "",
    type_name: "",
    customComplaint: "",
    description: "",
    priority: "Low",
    status: "Pending",
    image: [],
    video: [],
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [zones, setZones] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  /* ===== USER DATA FETCH ===== */
  useEffect(() => {
    const mobile = localStorage.getItem("mobile");
    if (!mobile) return;

    // Mobile se user data fetch karo
    axios.get(`http://localhost:5000/complaints/user-profile/${mobile}`)
      .then(({ data }) => {
        console.log(data);
        setFormData((prev) => ({
          ...prev,
          firstName: data.user.first_name || "",
          lastName: data.user.last_name || "",
          mobile_number: data.user.mobile_number || mobile,

        }));
      })
      .catch((err) => console.error("User fetch failed:", err));
  }, []);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/settings/categories"
        );
        console.log(response.data);
        setCategories(response.data);

        if (response.data.length > 0) {
          setFormData((prev) => ({
            ...prev,
            category_id: response.data[0].category_id,
          }));
        }
      } catch (error) {
        console.error("Category fetch error:", error);
      }
    };

    fetchCategories();
  }, []);




  useEffect(() => {
    if (!formData.category_id) return;
  console.log(formData);
    const fetchSubCategories = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/settings/sub-categories/${formData.category_id}`,
        );

        setSubCategories(response.data);

        if (response.data.length > 0) {
          setFormData((prev) => ({
            ...prev,
            sub_category_id: response.data[0].sub_category_id,
          }));
        }
      } catch (error) {
        console.error("Sub-category fetch error:", error);
      }
    };

    fetchSubCategories();
  }, [formData.category_id]);

  /* ===== ZONES FETCH ===== */

  useEffect(() => {
    axios.get("http://localhost:5000/complaints/zones")
      .then(({ data }) => {
        setZones(data);
        if (data.length > 0) {
          setFormData((prev) => ({ ...prev, zone_name: data[0].zone_name }));
        }
      })
      .catch((err) => console.error("Zones fetch failed:", err));
  }, []);

  /* ===== DEFAULT TYPE ===== */
  useEffect(() => {
    if (!formData.type_name && servicesData?.length > 0) {
      const defaultType = servicesData[0]?.services[0]?.title || "";
      if (defaultType) setFormData((prev) => ({ ...prev, type_name: defaultType }));
    }
  }, []);

  /* ===== PREVIEWS ===== */
  const imagePreviewUrls = useMemo(
    () => formData.image.map((file) => URL.createObjectURL(file)),
    [formData.image]
  );
  const videoPreviewUrls = useMemo(
    () => formData.video.map((file) => URL.createObjectURL(file)),
    [formData.video]
  );

  /* ===== HANDLE CHANGE ===== */
  const handleChange = ({ target: { name, type, files, value } }) => {
    if (type === "file") {
      setFormData((prev) => ({ ...prev, [name]: [...prev[name], ...Array.from(files)] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  /* ===== LOCATION ===== */
  const handleGetLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async ({ coords: { latitude, longitude } }) => {
      try {
        const res = await fetch(`https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=${API_KEY}`);
        const data = await res.json();
        if (data.results?.length > 0) {
          const c = data.results[0].components;
          const readableAddress = [
            c.road || c.neighbourhood || "",
            c.city || c.town || "",
            c.state || "",
            c.postcode || "",
            c.country || "",
          ].filter(Boolean).join(", ");

          setFormData((prev) => ({ ...prev, address: readableAddress, location: readableAddress }));
        }
      } catch (err) {
        console.error("Location Error:", err);
      }
    });
  };

  /* ===== VALIDATION ===== */
  const validateForm = () => {
    const validationErrors = {};
    if (!validateName(formData.firstName?.trim())) validationErrors.firstName = "First Name is required";
    if (!validateName(formData.lastName?.trim())) validationErrors.lastName = "Last Name is required";
    if (!validateMobile(formData.mobile_number?.trim())) validationErrors.mobile_number = "Valid Mobile Number is required";
    if (!validateEmail(formData.email?.trim())) validationErrors.email = "Valid Email is required";
    if (!formData.zone_name?.trim()) validationErrors.zone_name = "Zone is required";
    if (!formData.address?.trim()) validationErrors.address = "Address is required";
    if (!formData.type_name?.trim()) validationErrors.type_name = "Complaint Type is required";
    if (formData.type_name === "Other" && !formData.customComplaint.trim())
      validationErrors.customComplaint = "Custom Complaint is required";
    if (!formData.description?.trim()) validationErrors.description = "Description is required";
    if (formData.image.length === 0) validationErrors.image = "At least one image is required";
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleReset = () => { setFormData(initialFormState); setErrors({}); };

  /* ===== SUBMIT ===== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const token = localStorage.getItem("token");
      const formPayload = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key === "image" || key === "video") return;
        if (key === "type_name" && formData.type_name === "Other") {
          formPayload.append("type_name", formData.customComplaint.trim());
          return;
        }
        if (key === "customComplaint") return;
        formPayload.append(key, typeof formData[key] === "string" ? formData[key].trim() : formData[key]);
      });

      formData.image.forEach((file) => formPayload.append("image", file));
      formData.video.forEach((file) => formPayload.append("video", file));

      await axios.post("http://localhost:5000/complaints/create", formPayload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Complaint Submitted Successfully");
      if (typeof refreshList === "function") refreshList();
      handleReset();
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting complaint");
    }
  };

  const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const sectionClass = "bg-white border border-gray-200 rounded-md p-6 space-y-4";
  const renderError = (field) => errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>;

  const renderFileUpload = (name, label, accept) => (
    <div>
      <label className={labelClass}>{label}</label>
      <label className="flex items-center justify-between w-full px-4 py-3 border border-dashed border-gray-400 rounded-md cursor-pointer hover:border-blue-500 transition">
        <span className="text-sm text-gray-600 truncate">
          {formData[name].length > 0 ? formData[name].map((f) => f.name).join(", ") : "Click to choose file"}
        </span>
        <span className="ml-4 px-3 py-1 text-xs bg-blue-600 text-white rounded">Browse</span>
        <input type="file" name={name} accept={accept} onChange={handleChange} multiple className="hidden" />
      </label>
      {renderError(name)}
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-100">
      <h2 className="text-lg font-semibold mb-4">Register Complaint</h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div className={sectionClass}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {["firstName", "lastName", "mobile_number", "email"].map((field) => (
              <div key={field}>
                <label className={labelClass}>
                  {field === "mobile_number"
                    ? "Mobile No."
                    : field.charAt(0).toUpperCase() + field.slice(1)}
                </label>

                <input
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={field === "mobile_number"}
                />

                {renderError(field)}
              </div>
            ))}

            <div>
              <label className={labelClass}>Zone</label>
              <select
                name="zone_name"
                value={formData.zone_name}
                onChange={handleChange}
                className={inputClass}
              >
                <option>East</option>
                <option>West</option>
                <option>North</option>
                <option>South</option>
              </select>
              {renderError("zone_name")}
            </div>

            <div>
              <label className={labelClass}>Address</label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={inputClass}
              />
              {renderError("address")}
            </div>
          </div>

          <button
            type="button"
            onClick={handleGetLocation}
            className="px-4 py-2 bg-gray-600 text-white text-sm rounded-md mt-4"
          >
            Get Current Location
          </button>
        </div>

        <div className={sectionClass}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className={labelClass}>Category</label>

              <select
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option
                    key={category.category_id}
                    value={category.category_id}
                  >
                    {category.category_name}
                  </option>
                ))}
              </select>

              {renderError("category_id")}
            </div>

            <div>
              <label className={labelClass}>Complaint Type</label>

              <select
                name="sub_category_id"
                value={formData.sub_category_id}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Complaint Type</option>

                {subCategories.map((subCategory) => (

                  <option
                    key={subCategory.subcat_id}
                    value={subCategory.subcat_id}
                  >
                    {subCategory.subcat_name}
                  </option>
                ))}
              </select>

              {renderError("sub_category_id")}
            </div>

            <div>
              <label className={labelClass}>Priority</label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Description</label>

              <textarea
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                className={inputClass}
              />

              {renderError("description")}
            </div>

          </div>
        </div>

        <div className={sectionClass}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderFileUpload("image", "Image Upload", "image/*")}
            {renderFileUpload("video", "Video Upload", "video/*")}
          </div>

          {(imagePreviewUrls.length > 0 ||
            videoPreviewUrls.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

                {imagePreviewUrls.map((url) => (
                  <img
                    key={url}
                    src={url}
                    className="w-full h-60 object-cover rounded-md border"
                  />
                ))}

                {videoPreviewUrls.map((url) => (
                  <video
                    key={url}
                    src={url}
                    controls
                    className="w-full h-60 rounded-md border"
                  />
                ))}

              </div>
            )}
        </div>

        <div className="flex gap-4">
          <button type="submit" className="px-6 py-2 bg-blue-600 text-white text-sm rounded-md">
            Generate Complaint
          </button>

          <button type="button" onClick={handleReset} className="px-6 py-2 bg-gray-400 text-white text-sm rounded-md">
            Reset
          </button>
        </div>

      </form>
    </div>
  );
};

export default ComplaintForm;