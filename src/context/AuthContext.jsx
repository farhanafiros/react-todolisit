
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem("loggedInUser")) || null;
    });

    function register(name, password) {
        const users = JSON.parse(localStorage.getItem("users")) || {};

        if (users[name]) {
            return false;
        }

        users[name] = { name, password };

        localStorage.setItem("users", JSON.stringify(users));

        return true;
    }

    function login(name, password) {
        const users = JSON.parse(localStorage.getItem("users")) || {};

        if (users[name] && users[name].password === password) {
            const loggedInUser = { name };

            setUser(loggedInUser);
            localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

            return true;
        }

        return false;
    }

    function logout() {
        setUser(null);
        localStorage.removeItem("loggedInUser");
    }

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
