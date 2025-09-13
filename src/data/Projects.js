import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";

//DO NOOTTTT TOUCHHHH//
const Project = ({ project }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  const handleAddProject = (e) => {
    e.preventDefault();
    alert(`New Project: ${newProjectName}`);
    setNewProjectName("");
    setIsModalOpen(false);
  };

  return (
    <div className="project-page">
      <h1>Project</h1>

      {/* Floating Add Project Button */}
      <div className="add-project">
      
        
        <button onClick={() => setIsModalOpen(true)}>+</button>
        <span>Add Project</span>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Project</h2>
            <form onSubmit={handleAddProject}>
              <input
                type="text"
                placeholder="Project Name"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                required
              />
              <div className="modal-actions">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Project;
