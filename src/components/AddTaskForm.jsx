import React, { useState } from 'react'

const AddTaskForm = ({ addTask, taskToEdit, setTaskToEdit, setShowAddTask }) => {
  const [formData, setFormData] = useState({
    text: taskToEdit ? taskToEdit.text : '',
    day: taskToEdit ? taskToEdit.day : '',
    reminder: taskToEdit ? taskToEdit.reminder : false
  })

  function onSubmit(e) {
    e.preventDefault();
    
    if (!formData.text) {
      alert("Please Complete Form!");
      return;
    }
    
    addTask(formData)
    
    setFormData({
      text: '',
      day: '',
      reminder: false
    })
    
    setTaskToEdit(null)
    setShowAddTask(false)
  }

  return (
    <form onSubmit={onSubmit} className="add-form">
      <div className="form-control">
        <label htmlFor="userTask">Task</label>
        <input 
          value={formData.text} 
          onChange={(e) => setFormData({...formData, text: e.target.value})} 
          type="text" 
          id="userTask" 
          placeholder="Enter your task..."
        />
      </div>

      <div className="form-control">
        <label htmlFor="userDate">Day & Time</label>
        <input 
          value={formData.day} 
          onChange={(e) => setFormData({...formData, day: e.target.value})} 
          type="text" 
          id='userDate' 
          placeholder="e.g., Feb 10th at 3:00pm"
        />
      </div>
      
      <div className="form-control form-control-check">
        <label htmlFor="isRemind">Set Reminder</label>
        <input
          checked={formData.reminder}
          onChange={(e) => setFormData({...formData, reminder: e.currentTarget.checked})}
          type="checkbox" 
          id="isRemind"
        />
      </div>
      
      <input 
        className='btn btn-block' 
        type="submit" 
        value={taskToEdit ? "Update Task" : "Save Task"} 
      />
    </form>
  )
}

export default AddTaskForm