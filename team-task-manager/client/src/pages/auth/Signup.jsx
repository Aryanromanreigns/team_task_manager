import { useState } from "react";

import API from "../../api/axios";

import toast from "react-hot-toast";

import {
  Link,
  useNavigate,
} from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "member",
    });

  const submitHandler = async (
    e
  ) => {
    e.preventDefault();

    try {
      await API.post(
        "/auth/register",
        formData
      );

      toast.success(
        "Account Created"
      );

      navigate("/login");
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
          Signup
        </h1>

        <div className="space-y-5">
          <input
            type="text"
            placeholder="Name"
            className="input"
            onChange={(e) =>
              setFormData({
                ...formData,
                name:
                  e.target.value,
              })
            }
          />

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

          <select
            className="input"
            onChange={(e) =>
              setFormData({
                ...formData,
                role:
                  e.target.value,
              })
            }
          >
            <option value="member">
              Member
            </option>

            <option value="admin">
              Admin
            </option>
          </select>

          <button className="btn btn-primary w-full">
            Signup
          </button>

          <p className="text-center">
            Already have account?
            {" "}
            <Link
              to="/login"
              className="text-indigo-500"
            >
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Signup;