import Button from "./Button.jsx";

const Header = ({setShowAddTask , showAddTask , editTask}) => {
 
  return (
    <header className="header">
      <h1 className="header">Task Tracker</h1>
      <Button setShowAddTask ={setShowAddTask}
       color={`${showAddTask ? 'red':'green'}`}
       text={`${showAddTask ? 'Close':'Add'}`} />
    </header>
  );
};

export default Header;

