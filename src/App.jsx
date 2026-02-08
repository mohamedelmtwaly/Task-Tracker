import React, { useEffect, useState } from "react";

import Header from "./components/Header.jsx";

import Tasks from "./components/Tasks.jsx";

import AddTaskForm from "./components/AddTaskForm.jsx";

function App() {
  const [tasks, setTasks] = useState([]);

  //Show Form Task
  const [showAddTask, setShowAddTask] = useState(false);

  //update task
  const [taskToEdit, setTaskToEdit] = useState(null);

  //HANDLERS
  // delete
  const deleteTask = (id) => {
    //clone
    //update
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleReminder = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, reminder: !task.reminder } : task,
      ),
    );
  };
  //add task
  const addTask = (task) => {
    if (taskToEdit) {
      // Update existing task
      setTasks(
        tasks.map((t) =>
          t.id === taskToEdit.id ? { ...t, ...task } : t
        )
      );
    } else {
      // Add new task
      console.log(task);
      const id = Math.floor(Math.random() * 1000) + 1;
      const newTask = { id, ...task };
      setTasks([...tasks, newTask]);
    }
  };

  //edit task
  const editTask = (task) => {
    setTaskToEdit(task);
    setShowAddTask(true);
  };

  return (
    <div className="container">
      <Header
        showAddTask={showAddTask}
        setShowAddTask={() => setShowAddTask(!showAddTask)}
      />
      {showAddTask && (
        <AddTaskForm
          taskToEdit={taskToEdit}
          setTaskToEdit={setTaskToEdit}
          tasks={tasks}
          setTasks={setTasks}
          addTask={addTask}
          setShowAddTask={setShowAddTask}

        />
      )}

      <Tasks
        editTask={editTask}
        tasks={tasks}
        deleteTask={deleteTask}
        toggleReminder={toggleReminder}
      />
    </div>
  );
}

export default App;
