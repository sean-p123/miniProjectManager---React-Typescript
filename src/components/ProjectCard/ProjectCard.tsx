import { useNavigate } from "react-router-dom";
import type { Project } from "../../types/Project";

interface ProjectCardProps {
    project: Project;
    onDelete: (id:number) => void;
}


function ProjectCard({project, onDelete}: ProjectCardProps) {
    const navigate = useNavigate();

    return (
        <div onClick={()=> navigate(`/projects/${project.id}`)} className="flex flex-col bg-white p-5 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800">
        {project.name}
      </h2>

      <p className="text-gray-600 mt-2">
        {project.description}
      </p>

      <div className="flex justify-between items-center mt-4">
        <span><span className="font-bold">Status:</span> {project.status}</span>
        <span><span className="font-bold">Task Count:</span> {project.taskCount} tasks</span>
        <span><span  className="font-bold">Due by:</span> {project.dueDate ?? "Unprovided"}</span>
      </div>
      <button className="self-end mt-6 border border-red-500 bg-red-500 text-white rounded-md px-3 py-1 hover:bg-red-600 transition-colors"
       onClick={(event)=>{
        event.stopPropagation();
        onDelete(project.id)
      }}
       ><span className="padding-1">Delete</span></button>
    </div>
    )
}

export default ProjectCard