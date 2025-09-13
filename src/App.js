import React, { useState } from "react";
import "./App.css";

import Sidebar from "./Components/Sidebar";
import TaskList from "./Components/Tasklist";
import Dashboard from "./Pages/Dashboard";
import Completed from "./Pages/Completed";
import Settings from "./Pages/Settings";
import ProjectPage from "./data/Projectpage";

const App = () => {
  // ---------------------
  // MAIN STATE
  // ---------------------
  const [page, setPage] = useState("dashboard"); // decides which screen/page to show
  const [collapsed, setCollapsed] = useState(false); // sidebar collapsed or not

  // Tasks state
  const [tasks, setTasks] = useState([
    { id: 1, title: "Fixed bug in login", completed: false },
    { id: 2, title: "Update API docs", completed: true },
  ]);

  // Projects state
  const [projects, setProjects] = useState([]);

  // ---------------------
  // TASK FUNCTIONS
  // ---------------------
  const addTask = (title) => {
    // add a new task to tasks array
    setTasks([...tasks, { id: Date.now(), title, completed: false }]);
  };

  const toggleTask = (id) => {
    // toggle task completed or not
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    // remove task from tasks array
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // ---------------------
  // PROJECT FUNCTIONS
  // ---------------------
  const addProject = (name) => {
    // add a new project
    if (!name.trim()) return; // ignore empty names
    const newProject = {
      id: Date.now(),
      name,
      tasks: [],
    };
    setProjects([...projects, newProject]); // add to projects array
  };

  const addTaskToProject = (projectId, taskNameOrId) => {
    // either add a new task or toggle existing one inside a project
    setProjects(
      projects.map((project) => {
        if (project.id === projectId) {
          if (typeof taskNameOrId === "string") {
            // add a new task to this project
            const newTask = { id: Date.now(), name: taskNameOrId, completed: false };
            return { ...project, tasks: [...project.tasks, newTask] };
          } else {
            // toggle existing task's completed status
            return {
              ...project,
              tasks: project.tasks.map((t) =>
                t.id === taskNameOrId ? { ...t, completed: !t.completed } : t
              ),
            };
          }
        }
        return project; // leave other projects untouched
      })
    );
  };

  // ---------------------
  // RENDER
  // ---------------------
  return (
    <div className="app">
      {/* Sidebar on the left */}
      <Sidebar
        setPage={setPage}                  // lets sidebar change page
        collapsed={collapsed}              // passes collapsed state
        toggleSidebar={() => setCollapsed(!collapsed)} // function to collapse
        projects={projects}                // pass projects so sidebar can list them
      />

      <main className="main">
        {/* DASHBOARD */}
        {page === "dashboard" && (
          <Dashboard
            tasks={tasks}                   // tasks for dashboard stats
            projects={projects}             // projects for dashboard list
            addProject={addProject}         // lets user add project from dashboard
            setPage={setPage}               // lets user click project and go to its page
          />
        )}

        {/* COMPLETED TASKS PAGE */}
        {page === "completed" && <Completed tasks={tasks} />}

        {/* SETTINGS PAGE */}
        {page === "settings" && <Settings />}

        {/* INDIVIDUAL PROJECT PAGE */}
        {page.startsWith("project-") && (
          <ProjectPage
            // find the project that matches the page id
            project={projects.find((p) => p.id === parseInt(page.split("-")[1], 10))}
            addTaskToProject={addTaskToProject} // lets you add or toggle tasks
          />
        )}
      </main>
    </div>
  );
};

export default App;
