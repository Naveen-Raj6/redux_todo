import { useDispatch } from "react-redux";
import { updateTodo, removeTodo } from "../features/todos/todoSlice";
import StatusBadge from "./StatusBadge";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();

  const changeStatus = (e) => {
    const newStatus = e.target.value;
    dispatch(updateTodo({ id: todo.id, data: { ...todo, status: newStatus } }));
  };

  return (
    <div className="bg-white p-4 rounded shadow flex items-center justify-between mb-2">
      <div>
        <p className="font-semibold">{todo.title}</p>
        <StatusBadge status={todo.status} />
      </div>

      <div className="flex items-center gap-3">
        <select
          className="border p-1 rounded"
          value={todo.status}
          onChange={changeStatus}
        >
          <option value="not_yet">Not Yet</option>
          <option value="wip">WIP</option>
          <option value="completed">Completed</option>
        </select>

        <button
          onClick={() => dispatch(removeTodo(todo.id))}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
