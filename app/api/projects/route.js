let projects = [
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
];

export async function GET() {
  return Response.json(projects);
}

export async function POST(request) {
  try {
    const data = await request.json();

    const newProject = {
      ...data,
      id: Date.now()
    };

    projects.push(newProject);

    return Response.json(newProject, { status: 201 });
  } catch {
    return Response.json(
      { message: "Failed to add project" },
      { status: 400 }
    );
  }
}

export async function PUT(request) {
  try {
    const data = await request.json();

    projects = projects.map(project =>
      project.id === data.id
        ? { ...project, ...data }
        : project
    );

    return Response.json({ message: "Project updated successfully" });
  } catch {
    return Response.json(
      { message: "Failed to update project" },
      { status: 400 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { id } = await request.json();

    projects = projects.filter(project => project.id !== Number(id));

    return Response.json({ message: "Project deleted successfully" });
  } catch {
    return Response.json(
      { message: "Failed to delete project" },
      { status: 400 }
    );
  }
}