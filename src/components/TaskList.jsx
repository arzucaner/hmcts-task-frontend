import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./TaskStyles.css";

const TaskList = ({ onEdit }) => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/");
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err.message);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.delete(`/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/${id}/status`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h2>Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li 
            key={task._id}
              className={`task-item ${task.status.replace(" ", "-").toLowerCase()}`}>
              <div>
                <strong>{task.title}</strong> - {task.status}
              </div>
              <div className="button-group">
                <button onClick={() => onEdit(task)}>Edit</button>
                <button onClick={() => deleteTask(task._id)}>Delete</button>
                <button onClick={() => updateStatus(task._id, "done")}>
                  Mark as Done
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
