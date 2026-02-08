import Task from "./Task";

const Tasks = ({ tasks, deleteTask, toggleReminder,editTask }) => {
  return (
    <>
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <Task
          editTask={editTask}
            task={task}
            key={task.id}
            deleteTask={deleteTask}
            toggleReminder={toggleReminder}
          />
        ))
      ) : (
        <p className="no-tasks">No Tasks To Show</p>
      )}
    </>
  );
};

export default Tasks;
