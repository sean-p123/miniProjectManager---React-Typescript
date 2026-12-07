import { useState } from "react";
import type { Project } from "../types/Project"
import ProjectForm from "../components/ProjectForm/ProjectForm";

interface ProjectsProps {
    projects: Project[];
    onAddProject: (newProject: Project) => void;
}

function Projects({projects, onAddProject}: ProjectsProps) {
    const [showProjectForm, setShowProjectForm] = useState(false);

    function toggleAddProject(){
        setShowProjectForm(current => !current);
    }

    function closeProjectForm() {
        setShowProjectForm(false);
    }

    return (
        <div>
            <div className="flex row-auto mb-5 justify-between">
                <h1 className="text-2xl font-bold">My Projects</h1>
                <button onClick={toggleAddProject} className="bg-blue-400 rounded-sm p-2 cursor-pointer text-white hover:bg-blue-600 transition-colors">{showProjectForm ? 'Cancel' : "Add New Project"}</button>
            </div>
            {!showProjectForm && (
            <div>
                {projects.map(project=> (
                    <div key={project.id} className="bg-white flex justify-between rounded-2xl m-2 p-5">
                        <span>{project.name}</span>
                        <span>{project.status}</span>
                        <button className="bg-blue-400 rounded-sm p-1 cursor-pointer text-white hover:bg-blue-600 transition-colors">See More</button>
                        </div>
                ))}
            </div>
            )}
            
            {showProjectForm && (
                <>
                <ProjectForm 
                onAddProject={onAddProject}         
                onClose={closeProjectForm}></ProjectForm> 
                </>
                
            )}
        </div>
    )
}

export default Projects