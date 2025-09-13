import React, { useState } from "react";

const ProjectPage = ({ project, addTaskToProject }) => {
  const [taskName, setTaskName] = useState("");

  if (!project) {
    return <h2>No project found</h2>;
  }

  const handleAddTask = () => {
    if (taskName.trim() === "") return;
    addTaskToProject(project.id, taskName);
    setTaskName("");
  };

  return (
    <div className="project-page">
      <h1>{project.name}</h1>

      <div className="task-form">
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Add a new task"
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <h3>Tasks</h3>
      <ul>
        {project.tasks.map((task) => (
          <li key={task.id}>
            <span
              onClick={() => addTaskToProject(project.id, task.id)}
              style={{
                cursor: "pointer",
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.name}
            </span>
            {task.completed ? " ✅" : " ❌"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectPage;

