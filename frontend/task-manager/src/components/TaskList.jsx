import TaskCard from "./TaskCard";

/**
 * Pure UI component:
 * just renders list of tasks
 */ 

const TaskList = ({ tasks, onEdit }) => {
  return (
    <div className="grid gap-5 mt-6">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TaskList;
