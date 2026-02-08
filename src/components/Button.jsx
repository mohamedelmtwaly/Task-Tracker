import React from "react";

const Button = ({ color, text, setShowAddTask }) => {
  return (
    <button 
      onClick={() => setShowAddTask()} 
      className="btn"
      style={{
        background: color === 'red' 
          ? 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)' 
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: color === 'red'
          ? '0 4px 15px rgba(255, 107, 107, 0.3)'
          : '0 4px 15px rgba(102, 126, 234, 0.3)'
      }}
    >
      {text}
    </button>
  );
};

export default Button;

