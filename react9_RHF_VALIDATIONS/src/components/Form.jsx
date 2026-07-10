import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const Form = ({ setUsers, setToggle, editUser, setEditUser,users }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  // Fill the form when editing a user
 useEffect(() => {
  if (editUser) {
    setValue("Name", editUser.Name);
    setValue("Email", editUser.Email);
    setValue("phone", editUser.phone);
    setValue("profileImage", editUser.profileImage);
  } else {
    reset();
  }
}, [editUser, reset, setValue]);

  const onSubmit = (data) => {
  let updatedUsers;

  if (editUser) {
    // Update existing user
    updatedUsers = users.map((user) =>
      user.id === editUser.id
        ? { ...data, id: editUser.id }
        : user
    );

    setEditUser(null);
  } else {
    // Add new user
    const newUser = {
      id: Date.now(),
      ...data,
    };

    updatedUsers = [...users, newUser];
  }

  setUsers(updatedUsers);

  // Save complete array to localStorage
  localStorage.setItem("users", JSON.stringify(updatedUsers));

  reset();
  setToggle(true);
};

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-blue-100 overflow-hidden border border-blue-100">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 px-6 py-8 text-center">
          <h2 className="text-2xl font-bold text-white tracking-wide">
            {editUser ? "Update User" : "Registration Form"}
          </h2>
          <p className="text-blue-200 text-sm mt-1">
            {editUser
              ? "Modify user details"
              : "Please enter your information below"}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 space-y-5 bg-gradient-to-b from-blue-50/30 to-white"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1.5">
              Name
            </label>

            <input
              {...register("Name", {
                required: "Name is required",
              })}
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50/50"
            />

            {errors.Name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.Name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1.5">
              Email
            </label>

            <input
              {...register("Email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email",
                },
              })}
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50/50"
            />

            {errors.Email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.Email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1.5">
              Phone Number
            </label>

            <input
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
              type="tel"
              placeholder="9876543210"
              className="w-full px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50/50"
            />

            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Profile Image */}
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1.5">
              Profile Image URL
            </label>

            <input
              {...register("profileImage", {
                required: "Image URL is required",
              })}
              type="url"
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50/50"
            />

            {errors.profileImage && (
              <p className="text-red-500 text-sm mt-1">
                {errors.profileImage.message}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-blue-900 hover:bg-blue-950 text-white py-3 rounded-lg font-semibold"
            >
              {editUser ? "Update User" : "Add User"}
            </button>

            <button
              type="button"
              onClick={() => {
                reset();
                setEditUser(null);
                setToggle(true);
              }}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-3 rounded-lg font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;