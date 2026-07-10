import React, { useState } from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import Form from "./components/Form";

const App = () => {
  // Load users from localStorage
  const [users, setUsers] = useState(() => {
    try {
      const storedUsers = localStorage.getItem("users");
      return storedUsers ? JSON.parse(storedUsers) : [];
    } catch (error) {
      console.error("Error loading users from localStorage:", error);
      return [];
    }
  });

  const [toggle, setToggle] = useState(true);
  const [editUser, setEditUser] = useState(null);

  return (
    <div className="w-screen min-h-screen bg-slate-100">
      <Navbar setToggle={setToggle} />

      {toggle ? (
        <div className="flex flex-wrap justify-center gap-6 p-6">
          {users.length === 0 ? (
            <h1 className="text-3xl font-bold text-gray-500 mt-10">
              No Users Added
            </h1>
          ) : (
            users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                users={users}
                setUsers={setUsers}
                setToggle={setToggle}
                setEditUser={setEditUser}
              />
            ))
          )}
        </div>
      ) : (
        <Form
          users={users}
          setUsers={setUsers}
          setToggle={setToggle}
          editUser={editUser}
          setEditUser={setEditUser}
        />
      )}
    </div>
  );
};

export default App;