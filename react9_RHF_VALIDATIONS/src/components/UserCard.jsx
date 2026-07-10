import React from "react";

const UserCard = ({
  user,
  users,
  setUsers,
  setToggle,
  setEditUser,
}) => {

  // Delete User
  const handleDelete = () => {
    const updatedUsers = users.filter(
      (item) => item.id !== user.id
    );

    setUsers(updatedUsers);

    // Update localStorage
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  // Update User
  const handleUpdate = () => {
    setEditUser(user);
    setToggle(false);
  };

  return (
    <div className="relative group max-w-sm rounded-3xl p-[3px] bg-gradient-to-r from-blue-500 via-blue-600 to-blue-800 transition-all duration-500">

      {/* Card */}
      <div className="relative bg-blue-200 rounded-[21px] p-6 flex flex-col items-center text-center">

        {/* Profile Image */}
        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-blue-900 shadow-lg mb-4">
          <img
            src={user.profileImage}
            alt={user.Name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* User Details */}
        <h1 className="text-2xl font-bold text-blue-900">
          {user.Name}
        </h1>

        <p className="text-blue-700 mt-2">
          {user.Email}
        </p>

        <p className="text-gray-700 mt-1">
          {user.phone}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 w-full mt-6">
          <button
            onClick={handleDelete}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
          >
            Delete
          </button>

          <button
            onClick={handleUpdate}
            className="flex-1 bg-blue-900 hover:bg-blue-950 text-white font-semibold py-2 rounded-lg transition"
          >
            Update
          </button>
        </div>

      </div>
    </div>
  );
};

export default UserCard;