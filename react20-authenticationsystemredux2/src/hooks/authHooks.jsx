import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { addUser } from "../features/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Load users from localStorage initially
  const [registeredUser, setRegisteredUser] = useState(() => {
    const users = localStorage.getItem("registeredUsers");
    return users ? JSON.parse(users) : [];
  });

  // Register
  const registerForm = (data) => {
    const updatedUsers = [...registeredUser, data];

    setRegisteredUser(updatedUsers);

    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(updatedUsers)
    );

    toast.success("Account Created Successfully!");

    reset();

  };

  // Login
  const loginForm = (data) => {
    const user = registeredUser.find(
      (val) =>
        val.email === data.email &&
        val.password === data.password
    );

    if (!user) {
      toast.error("Invalid Email or Password");
      return;
    }

    dispatch(addUser(user));
    localStorage.setItem("LoggedInUser",JSON.stringify(user));

    toast.success("Login Successful!");

    reset();

    navigate("/");
  };

  return {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    registerForm,
    loginForm,
  };
};