import React from "react";
import {
  Users,
  ShoppingBag,
  Layers,
  IndianRupee,
  ArrowUpRight,
  Activity,
} from "lucide-react";

const HomePage = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const cards = [
    {
      title: "Total Users",
      value: "10",
      icon: <Users size={28} />,
      color: "bg-blue-500",
    },
    {
      title: "Products",
      value: "20",
      icon: <ShoppingBag size={28} />,
      color: "bg-green-500",
    },
    {
      title: "Categories",
      value: "4",
      icon: <Layers size={28} />,
      color: "bg-orange-500",
    },
    {
      title: "Revenue",
      value: "₹1.25L",
      icon: <IndianRupee size={28} />,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="bg-slate-100 min-h-screen p-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl text-white p-8 shadow-lg">
        <h1 className="text-4xl font-bold">
          Welcome back, {user?.name || "User"} 👋
        </h1>

        <p className="mt-3 text-indigo-100 text-lg">
          Manage your products, users and orders from one place.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">{card.title}</p>

                <h2 className="text-3xl font-bold mt-2">
                  {card.value}
                </h2>
              </div>

              <div
                className={`${card.color} p-4 rounded-xl text-white`}
              >
                {card.icon}
              </div>
            </div>

            <div className="flex items-center gap-2 mt-5 text-green-600">
              <ArrowUpRight size={18} />
              <span className="text-sm font-medium">
                +12% this month
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold mb-5">
            Recent Activity
          </h2>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Activity className="text-indigo-600" />
              <p>User <b>Miriam</b> joined today.</p>
            </div>

            <div className="flex items-center gap-3">
              <Activity className="text-green-600" />
              <p>New product added successfully.</p>
            </div>

            <div className="flex items-center gap-3">
              <Activity className="text-orange-600" />
              <p>Inventory updated.</p>
            </div>

            <div className="flex items-center gap-3">
              <Activity className="text-red-600" />
              <p>3 new orders received.</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold mb-5">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <button className="bg-indigo-600 text-white rounded-xl py-4 hover:bg-indigo-700 transition">
              Add Product
            </button>

            <button className="bg-green-600 text-white rounded-xl py-4 hover:bg-green-700 transition">
              Add User
            </button>

            <button className="bg-orange-500 text-white rounded-xl py-4 hover:bg-orange-600 transition">
              View Orders
            </button>

            <button className="bg-purple-600 text-white rounded-xl py-4 hover:bg-purple-700 transition">
              Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;