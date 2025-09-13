import React from "react";
import { AnimatePresence } from "framer-motion";
import {motion } from "framer-motion";

const Completed =({ tasks}) => {
    return (
        <div className="content">
            <h2>Completed Tasks</h2>
            <ul>
                <AnimatePresence>
                    {tasks.filter(t=> t.completed).map((task) => (
                        <motion.li
                         key= {task.id}
                         className="task-item done"
                         initial={{opacity: 0, y:20}}
                         animate={{opacity: 1, y:0}}
                         exit={{opacity: 0, x:50}}
                         transition = {{duration: 0.3}}
                         
                         
                         
                         >
                            {task.title}
                         </motion.li>
                    ))}
                </AnimatePresence>
            </ul>
        </div>
    )
}
export default Completed;