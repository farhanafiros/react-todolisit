
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Auth.css";

function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function handleRegister(e) {
        e.preventDefault();

        if (!name.trim() || !password.trim()) {
            setMessage("Please fill all fields");
            return;
        }

        const success = register(name.trim(), password);

        if (success) {
            navigate("/login");
        } else {
            setMessage("Username already exists");
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo">🌿 TaskNest</div>

                <h1>Create Account</h1>
                <p className="subtitle">Start organizing your day</p>

                <form onSubmit={handleRegister}>
                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Enter username"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Create password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <p className="message">{message}</p>

                    <button className="auth-btn" type="submit">
                        Create Account
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
