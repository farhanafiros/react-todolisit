
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/Todo.css";

function TodoList({ user }) {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const storageKey = `todos_${user.name}`;

    const [tasks, setTasks] = useState(() => {
        return JSON.parse(localStorage.getItem(storageKey)) || [];
    });

    const [task, setTask] = useState("");

    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
    }, [tasks, storageKey]);

    function addTask(e) {
        e.preventDefault();

        if (!task.trim()) return;

        const newTask = {
            id: Date.now(),
            title: task.trim(),
            completed: false
        };

        setTasks((prev) => [...prev, newTask]);
        setTask("");
    }

    function toggleTask(id) {
        setTasks((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, completed: !item.completed }
                    : item
            )
        );
    }

    function deleteTask(id) {
        setTasks((prev) => prev.filter((item) => item.id !== id));
    }

    function handleLogout() {
        logout();
        navigate("/login");
    }

    const completedTasks = tasks.filter((item) => item.completed).length;
    const pendingTasks = tasks.length - completedTasks;

    return (
        <div className="dashboard">

            <aside className="sidebar">
                <div className="sidebar-logo">🌿 TaskNest</div>

                <div className="sidebar-menu">
                    <p className="active-menu">▦ Dashboard</p>
                    <p>✓ My Tasks</p>
                </div>

                <div className="sidebar-bottom">
                    <p>👤 {user.name}</p>
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout ↗
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>Todo Dashboard</h1>
                        <p>Welcome back, {user.name}! 🌱</p>
                    </div>

                    <div className="profile-icon">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                </header>

                <section className="stats">
                    <div className="stat-card">
                        <p>Total Tasks</p>
                        <h2>{tasks.length}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Completed</p>
                        <h2>{completedTasks}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Pending</p>
                        <h2>{pendingTasks}</h2>
                    </div>
                </section>

                <section className="todo-section">
                    <div className="section-heading">
                        <h2>My Tasks</h2>
                        <p>Keep moving forward, one task at a time.</p>
                    </div>

                    <form className="add-task-form" onSubmit={addTask}>
                        <input
                            type="text"
                            placeholder="What do you need to do today?"
                            value={task}
                            onChange={(e) => setTask(e.target.value)}
                        />

                        <button type="submit">+ Add Task</button>
                    </form>

                    <div className="task-list">
                        {tasks.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">🌱</div>
                                <h3>No tasks yet</h3>
                                <p>Add your first task and start your productive day!</p>
                            </div>
                        ) : (
                            tasks.map((item) => (
                                <div className="task-item" key={item.id}>
                                    <div className="task-info">
                                        <input
                                            type="checkbox"
                                            checked={item.completed}
                                            onChange={() => toggleTask(item.id)}
                                        />

                                        <span
                                            className={
                                                item.completed
                                                    ? "task-title completed"
                                                    : "task-title"
                                            }
                                        >
                                            {item.title}
                                        </span>
                                    </div>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteTask(item.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                <footer className="dashboard-footer">
                    Made with 🌿 TaskNest | Stay productive
                </footer>
            </main>
        </div>
    );
}

export default TodoList;
