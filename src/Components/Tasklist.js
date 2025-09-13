import React, { useState } from "react"; // useState lets us store and update state
import { AnimatePresence } from "framer-motion"; // for animating tasks when they enter/leave
import TaskItem from "./TaskItem"; // individual task component

// TaskList handles showing a list of tasks and adding new ones
const TaskList = ({ tasks, addTask, toggleTask, deleteTask }) => {
  // newTask holds the current input from the user
  const [newTask, setNewTask] = useState(""); // remember input value

  // Called when the user submits the form
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    if (newTask.trim()) { // ignore empty input
      addTask(newTask); // call addTask from App.js to add it to the state
      setNewTask(""); // clear the input after adding
    }
  };

  return (
    <div className="content">
      <h2>Your Tasks</h2>

      {/* Form to add a new task */}
      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          value={newTask} // controlled input
          onChange={(e) => setNewTask(e.target.value)} // update state as user types
          placeholder="Add a new task ..."
        />
        <button type="submit">+</button>
      </form>

      {/* Task list */}
      <ul>
        <AnimatePresence>
          {tasks.map((task) => (
            <TaskItem
              key={task.id} // unique key is important for React lists
              task={task} // pass task object
              toggleTask={toggleTask} // mark task complete/incomplete
              deleteTask={deleteTask} // remove task
            />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
};

export default TaskList;
