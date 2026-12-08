import ProgressBar from "./ProgressBar";

export default function ProjectCard({ name, location, progress, status }) {
return (
<div className="bg-white p-5 rounded-xl shadow">
<h3 className="text-lg font-bold text-gray-800">
{name}
</h3>

  <p className="text-gray-500 text-sm mt-1">
    {location}
  </p>

  <div className="flex justify-between mt-5 mb-2">
    <span className="text-sm text-gray-600">Progress</span>
    <span className="text-sm font-bold">{progress}%</span>
  </div>

  <ProgressBar progress={progress} />

  <p className="mt-4 text-sm text-blue-600">
    Status: {status}
  </p>
</div>

);
}