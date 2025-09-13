import React from "react"
import { motion } from "framer-motion";

const TaskItem =({ task, toggleTask, deleteTask}) => {
    return(
        <motion.li
        className={`task-item  ${task.completed ? "done" : "not completed"}`}
        initial={{opacity: 0, y:20}}
        animate={{ opacity: 1, y:0}}
        exit={{opacity: 0, x: 50}}
        transition={{ duration : 0.3}}
        whileHover={{ scale  : 1.02}}
        >
            {/* Clicking on the span will mark the task complete/incomplete */}
            <span onClick={() => toggleTask(task.id)}> {task.title}</span>
            
            <div className="actions">
                {/* Button also toggles completion */}
                <button onClick={() => toggleTask(task.id)}>
                    {task.completed ? "Done" :"Undone"}
                </button>
                
                {/* Delete task */}
                <button onClick={() => deleteTask(task.id)}> Delete </button>
            </div>
        </motion.li>
    )
}

export default TaskItem;
