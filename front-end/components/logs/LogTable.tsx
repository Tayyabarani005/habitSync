interface Props {
  logs: any[];
  onDelete: (id: string) => void;
}

export default function LogTable({ logs, onDelete }: Props) {
  return (
    <table className="w-full bg-white shadow rounded-xl">
      <thead>
        <tr>
          <th>Date</th>
          <th>Habit</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {logs.map((log) => (
          <tr key={log.id}>
            <td>{new Date(log.completed_date).toLocaleDateString()}</td>
            <td>{log.title ?? log.habit_title ?? log.habit?.title}</td>
            <td>{log.status}</td>
            <td>
              <button onClick={() => onDelete(log.id)} className="bg-red-500 text-white px-3 py-1 rounded">
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
