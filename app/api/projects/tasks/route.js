let tasks = [];

export async function GET() {
  return Response.json(tasks);
}

export async function POST(request) {
  const task = await request.json();
  const newTask = { id: Date.now(), ...task };
  tasks.push(newTask);
  return Response.json(newTask, { status: 201 });
}

export async function PUT(request) {
  const updatedTask = await request.json();

  tasks = tasks.map((task) =>
    task.id === updatedTask.id ? { ...task, ...updatedTask } : task
  );

  return Response.json({ message: "Task updated successfully" });
}

export async function DELETE(request) {
  const { id } = await request.json();
  tasks = tasks.filter((task) => task.id !== id);
  return Response.json({ message: "Task deleted successfully" });
}