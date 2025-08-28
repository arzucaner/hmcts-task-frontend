import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';



const Home = () => {
  const [editingTask, setEditingTask] = useState(null);
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <TaskForm editingTask={editingTask} onSuccess={() => setRefresh(!refresh)} />
      <TaskList onEdit={setEditingTask} key={refresh} />
    </div>
  );
};

export default Home;

