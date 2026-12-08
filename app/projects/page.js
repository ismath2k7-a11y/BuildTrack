"use client";

import { useState } from "react";
import { useProjects } from "../../context/ProjectContext";

export default function Projects() {

  const {
    projects,
    addProject,
    deleteProject,
    updateProject
  } = useProjects();

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");

  // Add Project
  function handleAdd() {

    if (!name.trim() || !location.trim() || !budget) {
      alert("Please fill all fields");
      return;
    }

    if (!Number.isFinite(Number(budget)) || Number(budget) <= 0) {
      alert("Enter a valid budget");
      return;
    }

    addProject({
      name,
      location,
      budget: Number(budget),
      spent: 0,
      progress: 0,
      status: "In Progress"
    });

    setName("");
    setLocation("");
    setBudget("");

    alert("Project added successfully!");
  }

  // Edit Project
  function handleEdit(project) {

    const newName = prompt("Enter project name:", project.name);

    if (newName === null) return;

    const newLocation = prompt(
      "Enter project location:",
      project.location
    );

    if (newLocation === null) return;

    const newProgress = prompt(
      "Enter project progress (0-100):",
      project.progress
    );

    if (newProgress === null) return;

    const progress = Number(newProgress);

    if (
      !newName.trim() ||
      !newLocation.trim() ||
      !Number.isInteger(progress) ||
      progress < 0 ||
      progress > 100
    ) {
      alert("Please enter valid project details");
      return;
    }

    updateProject(project.id, {
      name: newName,
      location: newLocation,
      progress,
      status: progress === 100 ? "Completed" : "In Progress"
    });

    alert("Project updated successfully!");
  }

  // Delete Project
  function handleDelete(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmDelete) {
      deleteProject(id);
    }
  }

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Projects Management
      </h1>

      {/* Add Project Form */}

      <div className="bg-white p-6 rounded-xl shadow mb-8">

        <h2 className="text-xl font-bold mb-5">
          Add New Project
        </h2>

        <input
          type="text"
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-3 rounded w-full mb-4"
        />

        <input
          type="text"
          placeholder="Project Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-3 rounded w-full mb-4"
        />

        <input
          type="number"
          min="1"
          placeholder="Project Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="border p-3 rounded w-full mb-4"
        />

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          + Add Project
        </button>

      </div>

      {/* Project List */}

      <h2 className="text-xl font-bold mb-5">
        All Projects ({projects.length})
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {projects.map((project) => (

          <div
            key={project.id}
            className="bg-white p-6 rounded-xl shadow"
          >

            <h3 className="text-xl font-bold text-gray-800">
              {project.name}
            </h3>

            <p className="text-gray-500 mt-1">
              {project.location}
            </p>

            <div className="mt-5">

              <div className="flex justify-between mb-2">

                <span>Progress</span>

                <span className="font-bold">
                  {project.progress}%
                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">

                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />

              </div>

            </div>

            <p className="mt-4">
              Budget: ₹{project.budget.toLocaleString("en-IN")}
            </p>

            <p className="mt-2 text-blue-600">
              Status: {project.status}
            </p>

            <div className="flex gap-3 mt-5">

              <button
                onClick={() => handleEdit(project)}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(project.id)}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}