
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import TodoList from "./pages/TodoList";
import ProtectedRoute from "./components/ProtectedRoute";

function AppRoutes() {
    const { user } = useAuth();

    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route
                path="/login"
                element={user ? <Navigate to="/todos" replace /> : <Login />}
            />

            <Route
                path="/register"
                element={user ? <Navigate to="/todos" replace /> : <Register />}
            />

            <Route
                path="/todos"
                element={
                    <ProtectedRoute>
                        <TodoList user={user} />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
