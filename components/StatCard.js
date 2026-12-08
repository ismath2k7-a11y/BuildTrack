export default function StatCard({ title, value, description }) {
return (
<div className="bg-white p-6 rounded-xl shadow">
<h3 className="text-gray-500 text-sm">{title}</h3>

  <p className="text-3xl font-bold text-slate-800 mt-2">
    {value}
  </p>

  <p className="text-sm text-green-600 mt-2">
    {description}
  </p>
</div>

);
}