import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "completed";
}

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    setIsLoading(true);
    try {
      const response = await api.post("/tasks", { title: newTaskTitle });
      setTasks([response.data, ...tasks]);
      setNewTaskTitle("");
    } catch (error) {
      console.error("Failed to create task", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStatus = async (task: Task) => {
    const updatedStatus = task.status === "pending" ? "completed" : "pending";
    try {
      const response = await api.put(`/tasks/${task._id}`, { status: updatedStatus });
      setTasks(tasks.map((t) => (t._id === task._id ? response.data : t)));
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Failed to delete task", error);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h2>Welcome, {user?.name}!</h2>
        <button 
          onClick={logout} 
          style={{ padding: "8px 16px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Logout
        </button>
      </div>

      <form onSubmit={handleCreateTask} style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          required
          style={{ flex: 1, padding: "10px", fontSize: "16px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button 
          type="submit" 
          disabled={isLoading}
          style={{ padding: "10px 20px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          {isLoading ? "Adding..." : "Add Task"}
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>No tasks yet. Create one above!</p>
        ) : (
          tasks.map((task) => (
            <li 
              key={task._id} 
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px", marginBottom: "10px", border: "1px solid #eee", borderRadius: "4px", backgroundColor: task.status === "completed" ? "#f8f9fa" : "white" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <input 
                  type="checkbox" 
                  checked={task.status === "completed"} 
                  onChange={() => handleToggleStatus(task)} 
                  style={{ cursor: "pointer", width: "18px", height: "18px" }}
                />
                <span style={{ fontSize: "18px", textDecoration: task.status === "completed" ? "line-through" : "none", color: task.status === "completed" ? "#999" : "#000" }}>
                  {task.title}
                </span>
              </div>
              <button 
                onClick={() => handleDeleteTask(task._id)}
                style={{ padding: "6px 12px", backgroundColor: "#ff4d4f", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default Dashboard;