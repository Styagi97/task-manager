import { useNavigate } from "react-router-dom";
import { useTask } from "../context/TaskContext";

/**
 * Single task UI card
 */

const TaskCard = ({ task, onEdit }) => {
  const navigate = useNavigate();
  const { deleteTask, toggleStatus } = useTask();

  return (
    <div className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">
      {/* Title */}
      <h2 className="text-xl font-bold text-gray-800">{task.title}</h2>

      {/* description */}
      <p className="text-gray-600 mt-2">{task.description}</p>

      {/* status */}
      <div className="mt-3">
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            task.status === "Completed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {task.status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-4">

        {/* Edit */}
        <button
          onClick={() => onEdit(task)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </button>

{/* delete */}
        <button
          onClick={() => deleteTask(task._id)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>

{/* Toggle Status */}
        <button
          onClick={() => toggleStatus(task)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Toggle
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
