interface Props {
  habits: any[];
  onDelete: (id: string) => void;
}

export default function HabitTable({
  habits,
  onDelete,
}: Props) {
  return (
    <table className="w-full bg-white shadow rounded-xl">
      <thead>
        <tr>
          <th>Title</th>
          <th>Category</th>
          <th>Frequency</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {habits.map((habit) => (
          <tr key={habit.id}>
            <td>{habit.title}</td>
            <td>{habit.category}</td>
            <td>{habit.frequency}</td>

            <td>
              <button
                onClick={() =>
                  onDelete(habit.id)
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}