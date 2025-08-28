import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './TaskStyles.css';

const initialState = {
  title: '',
  description: '',
  dueDate: '',
  status: 'to-do',
};

const TaskForm = ({ editingTask, onSuccess }) => {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingTask) {
      setFormData(editingTask);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData._id) {      
        await api.patch(`/${formData._id}/status`, { status: formData.status });
      } else {       
        await api.post('/', formData);
      }
      setFormData(initialState);
      onSuccess(); 
    } catch (err) {
      console.error('Form error', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{formData._id ? 'Edit Task' : 'Create Task'}</h2>
      <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
      <input type="date" name="dueDate" value={formData.dueDate.split('T')[0]} onChange={handleChange} />
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="to-do">To-Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button type="submit">{formData._id ? 'Update' : 'Add'}</button>
    </form>
  );
};

export default TaskForm;
