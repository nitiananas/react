import {
  User,
  Mail,
  Phone,
  MapPin,
  Hash,
} from "lucide-react";

const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 w-full max-w-sm">
      {/* Avatar */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-indigo-500 flex items-center justify-center text-white text-4xl font-bold">
          {user.name.firstname[0].toUpperCase()}
          {user.name.lastname[0].toUpperCase()}
        </div>

        <h2 className="mt-4 text-2xl font-bold text-gray-800 capitalize">
          {user.name.firstname} {user.name.lastname}
        </h2>

        <p className="text-gray-500">@{user.username}</p>
      </div>

      {/* User Details */}
      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-3">
          <Mail className="text-indigo-600" size={20} />
          <span className="text-gray-700">{user.email}</span>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="text-green-600" size={20} />
          <span className="text-gray-700">{user.phone}</span>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="text-red-500 mt-1" size={20} />
          <div className="text-gray-700">
            <p className="capitalize">
              {user.address.number}, {user.address.street}
            </p>
            <p className="capitalize">
              {user.address.city}, {user.address.zipcode}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Hash className="text-yellow-500" size={20} />
          <span className="text-gray-700">
            User ID: {user.id}
          </span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition">
          View Profile
        </button>

        <button className="flex-1 border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white py-2 rounded-lg transition">
          Message
        </button>
      </div>
    </div>
  );
};

export default UserCard;