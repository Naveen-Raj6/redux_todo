export default function StatusBadge({ status }) {
  const colors = {
    not_yet: "bg-gray-500",
    wip: "bg-yellow-500",
    completed: "bg-green-600",
  };

  return (
    <span className={`px-3 py-1 text-white rounded text-xs ${colors[status]}`}>
      {status.replace("_", " ").toUpperCase()}
    </span>
  );
}
