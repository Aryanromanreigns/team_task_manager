import { useState } from "react";

import API from "../../api/axios";

import toast from "react-hot-toast";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const { setUser } = useAuth();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const submitHandler = async (
    e
  ) => {
    e.preventDefault();

    try {
      const { data } =
        await API.post(
          "/auth/login",
          formData
        );

      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      setUser(data);

      toast.success(
        "Login Successful"
      );

      navigate("/");
    } catch (error) {
      toast.error(
        error.response.data.message
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={submitHandler}
        className="card w-full max-w-md"
      >
        <h1 className="text-4xl font-bold mb-8 text-center">
          Login
        </h1>

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="input"
            onChange={(e) =>
              setFormData({
                ...formData,
                email:
                  e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="input"
            onChange={(e) =>
              setFormData({
                ...formData,
                password:
                  e.target.value,
              })
            }
          />

          <button className="btn btn-primary w-full">
            Login
          </button>

          <p className="text-center">
            No account?
            {" "}
            <Link
              to="/signup"
              className="text-indigo-500"
            >
              Signup
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;