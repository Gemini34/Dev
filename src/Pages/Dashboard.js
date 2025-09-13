import React from "react";

const Dashboard = ({ tasks, projects, addProject, setPage }) => {
  const ongoingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);
  const totalTasks  = tasks.length + projects.reduce((sum, p) => sum + p.tasks.length, 0);


  // Fix logic: your existing add button will now add a project
  const handleAddFromDashboard = () => {
    const name = prompt("Enter project name:");
    if (!name) return; // user cancelled or left empty
    addProject(name); // update projects state in App.js
  };

  return (
    <div className="content">
      <h1>Dashboard</h1>

      <div className="dashboard-column">
        <div className="column ongoing">
          <h3>Ongoing Tasks</h3>
          <p>{ongoingTasks.length}</p>
        </div>
        <div className="column completed">
          <h3>Completed Tasks</h3>
          <p>{completedTasks.length}</p>
        </div>
        <div className="column total">
          <h3>Total tasks</h3>
          <p>{totalTasks}</p>
        </div>
      </div>

      {/* Original add button */}
      <div className="add-project">
        <button onClick={handleAddFromDashboard}>+</button>
      </div>

      {/* Display projects */}
      <div className="projects-list">
        <h3>Projects</h3>
        <ul>
          {projects.map(project => (
            <li key={project.id}>
              <button onClick={() => setPage(`project-${project.id}`)}>
                {project.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
