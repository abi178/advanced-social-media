import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();

  const { register: registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    console.log("Register submitted", data);
    
    try {
      await registerUser(data);

      toast.success("Registration successful!");

      navigate("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <h1>Register</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Full Name"
          {...register("fullName", {
            required: "Full Name is required",
          })}
        />

        <p className="error">{errors.fullName?.message}</p>

        <input
          placeholder="Username"
          {...register("username", {
            required: "Username is required",
          })}
        />

        <p className="error">{errors.username?.message}</p>

        <input
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
          })}
        />

        <p className="error">{errors.email?.message}</p>

        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
            minLength: 6,
          })}
        />

        <p className="error">{errors.password?.message}</p>

        <button type="submit" disabled={isSubmitting}>
          Register
        </button>

      </form>

      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>

    </div>
  );
}

export default Register;