import React from 'react';
import './TaskStyles.css';

function TaskItem({ task, onDelete, onStatusChange }) {
  const getStatusClass = (status) => {
    return status.replace(' ', '-').toLowerCase(); 
  };

  return (
    <div className={`task-item ${getStatusClass(task.status)}`}>
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <p className="task-meta">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
        <p className="task-meta">Status: {task.status}</p>
      </div>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="to-do">To-Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
