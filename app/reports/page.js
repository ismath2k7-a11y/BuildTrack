export default function Reports() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Project Reports
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Total Projects</h2>
          <p className="text-3xl font-bold mt-3">12</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Completed Projects</h2>
          <p className="text-3xl font-bold mt-3">4</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Ongoing Projects</h2>
          <p className="text-3xl font-bold mt-3">8</p>
        </div>

      </div>

      <div className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-xl font-bold mb-4">
          Project Summary
        </h2>

        <p className="text-gray-600">
          This report provides an overview of construction
          project activities and completion status.
        </p>
      </div>

    </div>
  );
}