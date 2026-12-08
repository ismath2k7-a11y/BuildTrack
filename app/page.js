"use client";

import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import { useProjects } from "../context/ProjectContext";

export default function Home() {

const { projects } = useProjects();

const totalProjects = projects.length;

const activeProjects = projects.filter(
project => project.status === "In Progress"
).length;

const completedProjects = projects.filter(
project => project.status === "Completed"
).length;

const totalBudget = projects.reduce(
(total, project) => total + Number(project.budget || 0), 0
);

return (
<div className="p-8">

  <h2 className="text-2xl font-bold mb-6">
    Dashboard Overview
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

    <StatCard
      title="Total Projects"
      value={totalProjects}
      description="All projects"
    />

    <StatCard
      title="Active Projects"
      value={activeProjects}
      description="Currently running"
    />

    <StatCard
      title="Completed"
      value={completedProjects}
      description="Successfully completed"
    />

    <StatCard
      title="Total Budget"
      value={`₹${(totalBudget / 100000).toFixed(1)} L`}
      description="Allocated budget"
    />

  </div>

  <h2 className="text-2xl font-bold mt-10 mb-6">
    Recent Projects
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    {projects.map(project => (

      <ProjectCard
        key={project.id}
        name={project.name}
        location={project.location}
        progress={project.progress}
        status={project.status}
      />

    ))}

  </div>

</div>

);
}