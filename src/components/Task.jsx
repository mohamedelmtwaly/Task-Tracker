import React from "react";
import { FaTimes } from "react-icons/fa";

const Task = ({ task, deleteTask, toggleReminder, editTask }) => {
  return (
    <div
      onDoubleClick={() => toggleReminder(task.id)} 
      className={`task ${task.reminder ? 'reminder' : ''}`}
    >
      <h3>
        {task.text}
        <FaTimes
          onClick={() => deleteTask(task.id)}
          style={{ 
            color: "#ff6b6b", 
            cursor: "pointer",
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.2) rotate(90deg)';
            e.target.style.color = '#ee5a24';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1) rotate(0deg)';
            e.target.style.color = '#ff6b6b';
          }}
        />
      </h3>
      <p>{task.day}</p>
    </div>
  );
};

export default Task;
