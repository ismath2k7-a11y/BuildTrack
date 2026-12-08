let budgets = [];

export async function GET() {
  return Response.json(budgets);
}

export async function POST(request) {
  const budget = await request.json();
  const newBudget = { id: Date.now(), ...budget };
  budgets.push(newBudget);
  return Response.json(newBudget, { status: 201 });
}

export async function PUT(request) {
  const updatedBudget = await request.json();

  budgets = budgets.map((budget) =>
    budget.id === updatedBudget.id
      ? { ...budget, ...updatedBudget }
      : budget
  );

  return Response.json({ message: "Budget updated successfully" });
}

export async function DELETE(request) {
  const { id } = await request.json();
  budgets = budgets.filter((budget) => budget.id !== id);
  return Response.json({ message: "Budget deleted successfully" });
}