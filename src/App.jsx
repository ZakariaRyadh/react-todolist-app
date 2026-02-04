import "./App.css";
import { useState } from "react";
import { Task } from "./task";
function App() {
  const [todoList, settodoList] = useState([]);
  const [newTask, setNewTask] = useState("");
  const handlechange = (event) => {
    setNewTask(event.target.value);
  };
  const addTask = () => {
    const trimmedtask =newTask.trim();
    if (trimmedtask ==="") {
      return;
    } else {
      const task = {
        id: todoList.length === 0 ? 1 : todoList[todoList.length - 1].id + 1,
        taskName: newTask,
        completed: false,
      };
      settodoList([...todoList, task]);
      setNewTask("");
    }
  };
  const deleteTask = (id) => {
    settodoList(todoList.filter((task) => task.id !== id));
  };
  const completeTask = (id) => {
    settodoList(
      todoList.map((task) => {
        if (task.id === id) {
          return { ...task, completed: true };
        } else {
          return task;
        }
      })
    );
  };
  return (
    <div className="app">
      <div className="addTask">
        <input 
        value={newTask} 
        onChange={handlechange}
        onKeyDown={(e)=>{if(e.key==="Enter")return addTask();}}
        />
        <button onClick={addTask}>add task</button>
      </div>
      <div className="list">
        {todoList.map((task) => {
          return (
            <Task
              taskName={task.taskName}
              id={task.id}
              completed={task.completed}
              deleteTask={deleteTask}
              completeTask={completeTask}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
