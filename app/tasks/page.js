"use client";

import { useEffect, useState } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from API
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch("/api/tasks");

        if (!response.ok) {
          throw new Error("Failed to load tasks");
        }

        let data = await response.json();

        // Add default tasks if the API is empty
        if (data.length === 0) {
          const defaultTasks = [
            { name: "Purchase construction materials", done: false },
            { name: "Complete foundation work", done: true },
            { name: "Electrical installation", done: false }
          ];

          data = [];

          for (const task of defaultTasks) {
            const result = await fetch("/api/tasks", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(task)
            });

            if (!result.ok) {
              throw new Error("Failed to add default tasks");
            }

            data.push(await result.json());
          }
        }

        setTasks(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  // Add task
  async function addTask() {
    if (!taskName.trim()) return;

    try {
      setError("");

      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: taskName,
          done: false
        })
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const newTask = await response.json();

      setTasks(prev => [...prev, newTask]);
      setTaskName("");
    } catch (err) {
      setError(err.message || "Could not add task");
    }
  }

  // Complete or undo task
  async function toggleTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const updatedTask = {
      ...task,
      done: !task.done
    };

    try {
      setError("");

      const response = await fetch("/api/tasks", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask)
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      setTasks(prev =>
        prev.map(task =>
          task.id === id ? updatedTask : task
        )
      );
    } catch (err) {
      setError(err.message || "Could not update task");
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      setError("");

      const response = await fetch("/api/tasks", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (err) {
      setError(err.message || "Could not delete task");
    }
  }

  return (
    <div className="p-4 md:p-8">

      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Task Management
      </h1>

      <div className="bg-white p-4 md:p-6 rounded-xl shadow">

        <div className="flex flex-col sm:flex-row gap-3 mb-6">

          <input
            className="border p-3 rounded flex-1 min-w-0"
            placeholder="Enter new task"
            value={taskName}
            onChange={e => setTaskName(e.target.value)}
          />

          <button
            onClick={addTask}
            className="bg-blue-600 text-white px-5 py-3 rounded"
          >
            Add Task
          </button>

        </div>

        {loading && (
          <p className="text-blue-600 py-4">
            Loading tasks...
          </p>
        )}

        {error && (
          <p className="text-red-600 bg-red-50 p-3 rounded mb-4">
            {error}
          </p>
        )}

        {!loading && tasks.length === 0 && !error && (
          <p className="text-gray-500 py-4">
            No tasks available. Add a new task.
          </p>
        )}

        {!loading && tasks.map(task => (

          <div
            key={task.id}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b p-4"
          >

            <span className={task.done ? "line-through text-gray-400" : ""}>
              {task.name}
            </span>

            <div className="flex gap-3">

              <button
                onClick={() => toggleTask(task.id)}
                className="bg-green-600 text-white px-3 py-2 rounded"
              >
                {task.done ? "Undo" : "Complete"}
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-600 text-white px-3 py-2 rounded"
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