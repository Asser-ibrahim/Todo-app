import "./App.css";
import { useState } from "react";
import AddTask from "./componants/AddTask";
import TaskItem from "./componants/TaskItem";


function App() {
  const [task, setTask] = useState(""); //  input 
  const [tasks, setTasks] = useState([]); // stores all tasks

// Add Function 
  function handleAddTask() {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  }

//Delete Functiom
function handleDelete(indexToDelete){
  const newTasks = tasks.filter(( _ , index) => index !== indexToDelete)
  setTasks(newTasks);
}  

  return (

    <div className="container">
      <div className="todo-box">
          <h1 className="title">My Tasks</h1>

          <AddTask
          task={task}
          setTask={setTask}
          handleAddTask={handleAddTask}
          />

          <ul>
          {tasks.map((t, index) => (
            <TaskItem
            key={index}
            task={t}
            index={index}
            handleDelete={handleDelete}
            />
          ))}
          </ul>

      </div>
    </div>
  );
}

export default App
