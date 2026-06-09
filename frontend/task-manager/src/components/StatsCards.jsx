import { useTask } from "../context/TaskContext";

const StatsCards = () => {
  const { tasks } = useTask();

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div className="grid md:grid-cols-3 gap-4 mb-6">

      <div className="bg-blue-600 text-white p-5 rounded-xl">
        <h3>Total Tasks</h3>
        <p className="text-3xl font-bold">
          {tasks.length}
        </p>
      </div>

      <div className="bg-green-600 text-white p-5 rounded-xl">
        <h3>Completed</h3>
        <p className="text-3xl font-bold">
          {completed}
        </p>
      </div>

      <div className="bg-red-600 text-white p-5 rounded-xl">
        <h3>Pending</h3>
        <p className="text-3xl font-bold">
          {pending}
        </p>
      </div>

    </div>
  );
};

export default StatsCards;