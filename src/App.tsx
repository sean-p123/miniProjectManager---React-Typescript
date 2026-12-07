import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar/Navbar"
import Dashboard from "./pages/Dashboard"
import Projects from "./pages/Projects"
import ProjectDetails from "./pages/ProjectDetails"
import './App.css'
import Teams from "./pages/Teams"
import About from "./pages/About"
import { useState } from "react"
import type { Project } from "./types/Project"
import { projects as initialProjects } from "./data/projects"

function App() {

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  
      const handleDelete = (id: number) => {
          setProjects(currentProjects => 
              currentProjects.filter(project => project.id !== id)
          )
      }

      const onAddProjects = (newProject: Project) => {
          setProjects(currentProjects => 
              [...currentProjects,
                newProject
              ]
          )
      } 
  
      
   return( 
     <BrowserRouter>
            <div className="app">
                <Navbar />

                <main>
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard projects={projects} onDelete={handleDelete}/>} />
                        <Route path="/projects" element={<Projects projects={projects} onAddProject={onAddProjects}/>} />
                        <Route path="/projects/:id" element={<ProjectDetails />} />
                        <Route path="/teams" element={<Teams />} />
                        <Route path="/about" element={<About />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    
   )
}
export default App
