import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api/userService"; // Axios POST to backend

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Backend POST
      const response = await loginUser(credentials);

      const user = response.data; // backend response includes role, userId, email etc.
console.log(user);
      
      // Save logged-in user in localStorage
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login successful!");

      // Redirect based on role
      if (user.role === "ADMIN") {
        navigate("/admin/dashboard"); // Admin Dashboard
      } else {
        navigate("/"); // Student Home
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Invalid username or password!");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="name"
          className="form-control mb-2"
          value={credentials.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="email"
          className="form-control mb-2"
          value={credentials.email}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary">Login</button>
      </form>

       {/* New user registration link */}
      <p className="mt-3 text-center">
        New user?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/register")}
        >
          Register here
        </span>
      </p>
    </div>
  );
};

export default Login;
