import { useState, useRef, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { RiHome9Fill } from "react-icons/ri";
import { FiEdit } from "react-icons/fi";
import axios from "axios";

const CommonProfile = ({ role }) => {
  const fileInputRef = useRef(null);

  const [isEditing, setIsEditing]       = useState(false);
  const [profileImage, setProfileImage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading]           = useState(true);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName:  "",
    email:     "",
    phone:     "",
    address:   "",
    zone:      "",
    roleName:  "",
  });

  const token   = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  /* ===== FETCH PROFILE ===== */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        if (role === "user") {
          // User — mobile se fetch
          const mobile = localStorage.getItem("mobile");
          if (!mobile) return;

          const { data } = await axios.get(
            `http://localhost:5000/complaints/user-profile/${mobile}`,
            { headers }
          );

          console.log("API RESPONSE:", data);
          console.log("USER PROFILE DATA:", data);
          setFormData({
            firstName: data.user.first_name    || "",
            lastName:  data.user.last_name     || "",
            email:     data.user.email         || "",
            phone:     data.user.mobile_number || "",
            address:   data.user.address       || "",
          });

          if (data.profile_photo) setProfileImage(data.profile_photo);

        } else {
          // Admin ya Staff — staff_id se fetch
          const staff_id = localStorage.getItem("staff_id");

          const { data } = await axios.get(
            `http://localhost:5000/staff/detail/${staff_id}`,
            { headers }
          );

          setFormData({
            firstName: data.first_name    || "",
            lastName:  data.last_name     || "",
            email:     data.email         || "",
            phone:     data.mobile_number || "",
            address:   "",
            zone:      data.zone_name     || "",
            roleName:  data.role_name     || "",
          });

          if (data.profile_photo) setProfileImage(data.profile_photo);
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [role]);

  /* ===== INPUT CHANGE ===== */
  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  /* ===== IMAGE SELECT ===== */
  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setProfileImage(URL.createObjectURL(file));
  };

  /* ===== SAVE PROFILE ===== */
  const handleSaveProfile = async () => {
    try {
      let uploadedImageUrl = profileImage;

      // Image upload
      if (selectedFile) {
        const imageForm = new FormData();
        imageForm.append("profileImage", selectedFile);

        const res = await axios.put(
          "http://localhost:5000/staff/upload-profile",
          imageForm,
          { headers: { ...headers, "Content-Type": "multipart/form-data" } }
        );
        uploadedImageUrl = res.data.image;
      }

      if (role === "user") {
        const mobile = localStorage.getItem("mobile");
        await axios.patch(
          `http://localhost:5000/complaints/user-profile/${mobile}`,
          {
            first_name:    formData.firstName,
            last_name:     formData.lastName,
            email:         formData.email,
            address:       formData.address,
          },
          { headers }
        );
      } else {
        const staff_id = localStorage.getItem("staff_id");
        await axios.patch(
          `http://localhost:5000/staff/update-profile/${staff_id}`,
          {
            first_name:    formData.firstName,
            last_name:     formData.lastName,
            mobile_number: formData.phone,
            email:         formData.email,

          },
          { headers }
        );
      }

      setSelectedFile(null);
      setIsEditing(false);
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  const inputClass = `w-full p-1.5 rounded-md bg-gray-100 border text-gray-800 transition ${
    isEditing
      ? "border-gray-300 focus:ring-2 focus:ring-blue-200"
      : "border-gray-200 opacity-70"
  }`;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-3 md:p-6 font-sans">
      <div className="max-w-4xl mx-auto overflow-hidden rounded-xl shadow-lg bg-white">

        {/* HEADER */}
        <div className="bg-blue-600 px-4 py-3 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white">My Profile</h2>
          <button
            onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
            className={`px-4 py-1.5 rounded-md text-sm transition ${
              isEditing ? "bg-green-600 text-white" : "bg-white text-black"
            }`}
          >
            {isEditing ? "Save Changes" : "Edit"}
          </button>
        </div>

        {/* PROFILE SECTION */}
        <div className="bg-white p-5 flex flex-col md:flex-row items-center gap-6 justify-evenly">

          {/* IMAGE */}
          <div className="relative text-center">
            <div className="w-50 h-50 rounded-full overflow-hidden border-4 border-gray-200">
              <img
                src={profileImage || "/Profile.webp"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            {isEditing && (
              <button
                onClick={() => fileInputRef.current.click()}
                className="absolute bottom-4 right-2 bg-blue-600 text-white p-2 rounded-full"
              >
                <FiEdit />
              </button>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageSelect}
              className="hidden"
              accept="image/*"
            />
          </div>

          {/* INFO */}
          <div>
            <h1 className="text-2xl font-bold">
              {formData.firstName} {formData.lastName}
            </h1>

            {role !== "user" && (
              <p className="text-sm text-gray-500 mt-1">
                🏷️ {formData.roleName}
                {formData.zone && ` — 📍 ${formData.zone}`}
              </p>
            )}

            <div className="mt-2 text-sm space-y-1">
              <p><b>Phone:</b> {formData.phone  || "—"}</p>
              <p><b>Email:</b> {formData.email  || "—"}</p>
              {role === "user" && (
                <p><b>Address:</b> {formData.address || "—"}</p>
              )}
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="px-5 pb-5 space-y-6">

          {/* PERSONAL INFO */}
          <section className="border p-5 rounded-2xl">
            <h3 className="flex items-center gap-1 text-xs font-bold">
              <FaUser /> Personal Information
            </h3>
            <div className="grid md:grid-cols-2 gap-5 mt-3">
              {[
                ["First Name", "firstName"],
                ["Last Name",  "lastName"],
                ["Email",      "email"],
                ["Phone",      "phone"],
              ].map(([label, field]) => (
                <div key={field}>
                  <label className="text-xs">{label}</label>
                  <input
                    name={field}
                    value={formData[field]}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* ADDRESS — user only */}
          {role === "user" && (
            <section className="border p-5 rounded-2xl">
              <h3 className="flex items-center gap-1 text-xs font-bold">
                <RiHome9Fill /> Address
              </h3>
              <div className="mt-3">
                <label className="text-xs">Address</label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className={inputClass}
                />
              </div>
            </section>
          )}

          {/* WORK INFO — staff/admin only */}
          {role !== "user" && (
            <section className="border p-5 rounded-2xl">
              <h3 className="flex items-center gap-1 text-xs font-bold">
                <RiHome9Fill /> Work Information
              </h3>
              <div className="grid md:grid-cols-2 gap-5 mt-3">
                {[
                  ["Zone", "zone"],
                  ["Role", "roleName"],
                ].map(([label, field]) => (
                  <div key={field}>
                    <label className="text-xs">{label}</label>
                    <input
                      name={field}
                      value={formData[field]}
                      disabled
                      className={`${inputClass} cursor-not-allowed`}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* FOOTER */}
          <div className="h-10 bg-blue-600 rounded-md flex items-center justify-center">
            <span className="text-white text-xs">Profile Management System</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CommonProfile;