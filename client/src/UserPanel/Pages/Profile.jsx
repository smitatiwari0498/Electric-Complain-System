import React, { useState, useRef, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { RiHome9Fill } from "react-icons/ri";
import { useUser } from "../UserDashboardContext/UserProvider.jsx";

const Profile = () => {
  const fileInputRef = useRef(null);
  const { user, setUser } = useUser();

  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(user?.image || "");

  const [formData, setFormData] = useState({
    firstName: "Jeremy",
    lastName: "Rose",
    email: "hello@jeremyrose.com",
    phone: "+1 123 456 7890",
    address: "525 E 68th Street, New York, NY 10651-78",
    country: "USA",
    state: "New York",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setProfileImage(parsed?.image || "");
    }
  }, []);

  useEffect(() => {
    setUser({
      name: `${formData.firstName} ${formData.lastName}`,
      image: profileImage,
    });
  }, [formData.firstName, formData.lastName, profileImage]);

  const handleChange = ({ target: { name, value } }) =>
    setFormData((prev) => ({ ...prev, [name]: value }));

  const handleImageChange = ({ target: { files } }) => {
    if (!files?.[0]) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(files[0]);
  };

  const handleProfileUpdate = () => {
    const updatedUser = {
      ...user,
      name: `${formData.firstName} ${formData.lastName}`,
      image: profileImage,
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setIsEditing(false);
  };

  const inputStyle = `w-full p-1.5 rounded-md bg-gray-100 border text-gray-800 transition ${
    isEditing
      ? "border-gray-300 focus:ring-2 focus:ring-blue-200"
      : "border-gray-200 opacity-70"
  }`;

  return (
    <div className="min-h-screen bg-gray-100 p-3 md:p-6 font-sans">
      <div className="max-w-4xl mx-auto overflow-hidden rounded-xl shadow-lg bg-white">
        <div className="bg-blue-600 px-4 py-3 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white">My Profile</h2>
          <button
            onClick={() =>
              isEditing ? handleProfileUpdate() : setIsEditing(true)
            }
            className={`px-4 py-1.5 rounded-md text-sm transition ${
              isEditing
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-white text-black hover:bg-gray-100"
            }`}
          >
            {isEditing ? "Save Changes" : "✎ Edit"}
          </button>
        </div>

        <div className="bg-white p-5 flex flex-col md:flex-row items-center gap-6 justify-evenly">
          <div className="text-center">
            <div className="w-50 h-50 rounded-full overflow-hidden border-4 border-gray-200 bg-gray-100 shadow-sm">
              <img
                src={profileImage || "/Profile.webp"}
                alt="User"
                className="w-full h-full object-fit"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/Profile.webp";
                }}
              />
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
              accept="image/*"
            />

            <button
              onClick={() => fileInputRef.current.click()}
              className="mt-2 border border-gray-500 text-gray-600 px-3 py-1 rounded-md text-xs font-semibold hover:bg-green-50"
            >
              Image Upload
            </button>
          </div>

          <div className="text-black">
            <h1 className="text-2xl font-bold text-gray-900">
              {formData.firstName} {formData.lastName}
              <span className="text-xs font-normal text-gray-500 ml-2">
                📍 {formData.state}, {formData.country}
              </span>
            </h1>

            <div className="mt-2 space-y-1 text-sm">
              <p>
                <span className="font-semibold text-gray-500">Phone:</span>
                <span className="text-blue-500 ml-3 font-semibold">
                  {formData.phone}
                </span>
              </p>
              <p>
                <span className="font-semibold text-gray-500">E-mail:</span>
                <span className="text-blue-500 ml-4 font-semibold">
                  {formData.email}
                </span>
              </p>
              <p>
                <span className="font-semibold text-gray-500">Address:</span>
                <span className="text-gray-700 ml-3">{formData.address}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white px-5 pb-5 space-y-6">
          <section className="border border-gray-300 p-5 rounded-2xl">
            <h3 className="text-gray-800 mb-2 uppercase text-xs font-bold tracking-widest flex items-center gap-1">
              <FaUser /> Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                ["First Name", "firstName"],
                ["Last Name", "lastName"],
                ["Email Address", "email"],
                ["Phone Number", "phone"],
              ].map(([label, name]) => (
                <div key={name}>
                  <label className="block text-[12px] font-semibold text-gray-600 mb-1">
                    {label}
                  </label>
                  <input
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={inputStyle}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="border border-gray-300 p-5 rounded-2xl">
            <h3 className="flex items-center text-gray-800 mb-2 uppercase text-[16px] font-bold tracking-widest gap-1">
              <RiHome9Fill /> Address
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                ["Country", "country"],
                ["State", "state"],
              ].map(([label, name]) => (
                <div key={name}>
                  <label className="block text-[12px] font-semibold text-gray-600 mb-1">
                    {label}
                  </label>
                  <input
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={inputStyle}
                  />
                </div>
              ))}
            </div>
          </section>

          <div className="h-10 bg-blue-600 rounded-md flex items-center justify-center">
            <span className="text-white text-xs font-medium">
              Profile Management System
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;