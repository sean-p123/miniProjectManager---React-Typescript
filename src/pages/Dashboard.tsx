// import { useState } from "react";
import ProjectCard from "../components/ProjectCard/ProjectCard";
// import { projects as initialProjects } from "../data/projects";
import type { Project } from "../types/Project";

interface DashboardProps {
    projects: Project[];
    onDelete: (id:number) => void;
}

function Dashboard({projects, onDelete}: DashboardProps) {
//    0 const [projects, setProjects] = useState<Project[]>(initialProjects);

//     const handleDelete = (id: number) => {
//         setProjects(currentProjects => 
//             currentProjects.filter(project => project.id !== id)
//         )
//     }

    return (
        <div>
            <h1 className="mb-10 font-bold text-4xl">Dashboard</h1>

        <div  className="flex flex-col gap-5">
            {projects.map((project) => (
                <ProjectCard
                key={project.id}
                project={project}
                onDelete={onDelete}
                />
            ))}
        </div>
        </div>
            
    )
}

export default Dashboard