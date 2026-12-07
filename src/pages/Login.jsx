
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Auth.css";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        const success = login(name.trim(), password);

        if (success) {
            navigate("/todos");
        } else {
            setMessage("Invalid username or password");
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo">🌿 TaskNest</div>

                <h1>Welcome Back!</h1>
                <p className="subtitle">Your day, organized beautifully</p>

                <form onSubmit={handleLogin}>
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
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <p className="message">{message}</p>

                    <button className="auth-btn" type="submit">
                        Login
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
