import React from "react";
import { motion } from "framer-motion"; // motion lets us animate React components

// Sidebar receives props from App.js to handle navigation & collapsing
const Sidebar = ({ setPage, collapsed, toggleSidebar }) => {
  return (
    <motion.div
      className={`sidebar ${collapsed ? "collapsed" : ""}`} // add collapsed class if sidebar is shrunk
      animate={{ width: collapsed ? "70px" : "220px" }} // animated width change
      transition={{ duration: 0.3 }} // smooth animation over 0.3s
    >
      {/* Sidebar header */}
      <div className="sidebar-header">
        {!collapsed && <h2>Dev Tracker</h2>} {/* hide title when collapsed */}
        <button className="toggle-btn" onClick={toggleSidebar}>
          {collapsed ? ">>" : "<<"} {/* change icon based on state */}
        </button>
      </div>

      {/* Sidebar navigation buttons */}
      <ul>
        <li>
          <button className="sidebar-btn" onClick={() => setPage("dashboard")}>
            {!collapsed && "Dashboard"} {/* hide text if collapsed */}
          </button>
        </li>
        <li>
          <button className="sidebar-btn" onClick={() => setPage("projects")}>
            {!collapsed && "Projects"}
          </button>
        </li>
        <li>
          <button className="sidebar-btn" onClick={() => setPage("completed")}>
            {!collapsed && "Completed"}
          </button>
        </li>
        <li>
          <button className="sidebar-btn" onClick={() => setPage("settings")}>
            {!collapsed && "Settings"}
          </button>
        </li>
      </ul>
    </motion.div>
  );
};

export default Sidebar;
