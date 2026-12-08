"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const ProjectContext = createContext();

export function ProjectProvider({ children }) {

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Residential Building",
      location: "Mangalore",
      budget: 5000000,
      spent: 1500000,
      progress: 75,
      status: "In Progress"
    },
    {
      id: 2,
      name: "Commercial Complex",
      location: "Bangalore",
      budget: 8000000,
      spent: 3000000,
      progress: 45,
      status: "In Progress"
    },
    {
      id: 3,
      name: "Road Construction",
      location: "Udupi",
      budget: 4000000,
      spent: 4000000,
      progress: 100,
      status: "Completed"
    },
    {
      id: 4,
      name: "Apartment Project",
      location: "Mysore",
      budget: 3000000,
      spent: 500000,
      progress: 30,
      status: "In Progress"
    }
  ]);

  // Fetch projects from API
  useEffect(() => {

    async function fetchProjects() {

      try {
        const response = await fetch("/api/projects");

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await response.json();

        setProjects(data);

      } catch (error) {
        console.error("Projects API Error:", error);
      }

    }

    fetchProjects();

  }, []);

  // Add Project
  async function addProject(project) {

    try {

      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(project)
      });

      if (!response.ok) {
        throw new Error("Failed to add project");
      }

      const newProject = await response.json();

      setProjects(prev => [...prev, newProject]);

    } catch (error) {
      console.error(error);
      alert("Could not add project");
    }

  }

  // Delete Project
  async function deleteProject(id) {

    try {

      const response = await fetch("/api/projects", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id })
      });

      if (!response.ok) {
        throw new Error("Failed to delete project");
      }

      setProjects(prev =>
        prev.filter(project => project.id !== id)
      );

    } catch (error) {
      console.error(error);
      alert("Could not delete project");
    }

  }

  // Update Project
  async function updateProject(id, updatedData) {

    try {

      const response = await fetch("/api/projects", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          id,
          ...updatedData
        })
      });

      if (!response.ok) {
        throw new Error("Failed to update project");
      }

      setProjects(prev =>
        prev.map(project =>
          project.id === id
            ? { ...project, ...updatedData }
            : project
        )
      );

    } catch (error) {
      console.error(error);
      alert("Could not update project");
    }

  }

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        deleteProject,
        updateProject
      }}
    >
      {children}
    </ProjectContext.Provider>
  );

}

export function useProjects() {
  return useContext(ProjectContext);
}