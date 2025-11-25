import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todoSlice";

export default function TodoForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("not_yet");

  const handleSubmit = () => {
    if (!title.trim()) return;
    dispatch(addTodo({ title, status }));
    setTitle("");
    setStatus("not_yet");
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4 flex gap-3 items-center">
      <input
        className="border p-2 flex-1 rounded"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        className="border p-2 rounded"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="not_yet">Not Yet</option>
        <option value="wip">WIP</option>
        <option value="completed">Completed</option>
      </select>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </div>
  );
}
