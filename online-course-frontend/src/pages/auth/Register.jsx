import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../api/userService"; // backend POST

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        // password:"",
        role: "USER", // default
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Backend POST
            await registerUser(formData);
            alert("User registered successfully!");
            navigate("/login"); // go to login page
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="container mt-5">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="name"
                    className="form-control mb-2"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control mb-2"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
              
               
                <select
                    name="role"
                    className="form-select mb-2"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                </select>
                <button className="btn btn-primary">Register</button>
            </form>
        </div>
    );
};

export default Register;
