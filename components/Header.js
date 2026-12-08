export default function Header() {
  return (
    <header className="bg-white shadow p-5 flex justify-between items-center">

      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          BuildTrack
        </h2>

        <p className="text-gray-500 text-sm">
          Smart Construction Management System
        </p>
      </div>

      <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg">
        Admin
      </div>

    </header>
  );
}