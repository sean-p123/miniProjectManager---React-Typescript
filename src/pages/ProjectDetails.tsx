import { useParams } from "react-router-dom"
import { projects as initialProjects } from "../data/projects";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import { useState } from "react";
import type { Project } from "../types/Project";

function ProjectDetails() {
    const {id} = useParams();
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    
    const project = projects.find(p => Number(id) === p.id)

    const handleDelete = (id: number) => {
        setProjects(currentProjects => 
            currentProjects.filter(project => project.id !== id)
        )
    }

    if(!project){
        return (
            <span>Project not found</span>
        )
    }
    

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-5">
                Project Details
            </h1>
            <div  className="flex flex-col gap-5">
            
                <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDelete}
                />
            
        </div>
        </div>
    )
}

export default ProjectDetails