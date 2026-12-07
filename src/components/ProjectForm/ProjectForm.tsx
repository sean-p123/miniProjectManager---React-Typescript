import React, { useState } from "react"
import type { Project } from "../../types/Project";

interface ProjectFormProps{
    onAddProject: (newProject: Project) => void;
    onClose: () => void;
}

function ProjectForm({onAddProject, onClose}: ProjectFormProps){
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate]= useState("");
    const status = "New";
    
    function handleSubmit(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        
        const newProject: Project = {
        id: Date.now(),
        name,
        description,
        status,
        taskCount: 0,
        dueDate
        };

        onAddProject(newProject);
        onClose();
    }

    
    return(
    <form onSubmit={handleSubmit}>
       <div className="flex flex-col gap-2">
        <span className="text-lg font-bold mb-5">Add new project</span>
            <div className="flex flex-row">
                <label className="align-middle w-40">Project Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="border rounded-md p-2 w-md"
                    placeholder="Enter project name"
                />
            </div>
            <div className="flex flex-row">
                <label className="align-middle w-40">Description:</label>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    className="border rounded-md p-2 w-lg"
                    placeholder="Enter project description"
                />
            </div>
            <div className="flex flex-row">
                <label className="align-middle w-40">Due by:</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    className="border rounded-md p-2"
                    placeholder="Enter due by date"
                />
            </div>
            <button type="submit" className="ml-auto bg-blue-500 text-white rounded-md p-2 w-60  hover:bg-blue-600 transition-colors cursor-pointer">Add Project</button>
            </div>
    </form>)
}

export default ProjectForm