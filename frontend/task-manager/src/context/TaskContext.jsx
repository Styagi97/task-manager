import { createContext, useContext, useState } from "react";
import api from "../api/axiosConfig";
import { toast } from "react-toastify";

// Create Context
const TaskContext = createContext();

// Create Provider
export const TaskProvider = ({ children }) => {
  // =========================
  // STATE MANAGEMENT
  // =========================

  // Store all tasks
  const [tasks, setTasks] = useState([]);

  // Loading state for API calls
  const [loading, setLoading] = useState(false);

  //Error handling
  const [error, setError] = useState("");

  //Search input state
  const [searchTerm, setSearchTerm] = useState("");

  //Filter state (all,pending, completed)
  const [filterStatus, setFilterStatus] = useState("all");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  // Number of tasks per page
  const tasksPerPage = 5;

  // =========================
  // FETCH ALL TASKS
  // =========================

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tasks/all");

      // Extract tasks array from response
      const { tasks } = response.data;

      // Ensure data is always an array
      setTasks(Array.isArray(tasks) ? tasks : []);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // CREATE NEW TASK
  // =========================

  const createTask = async (taskData) => {
    try {
      await api.post("/tasks/create", taskData);

      toast.success("Task created successfully 🎉");

      //Refresh task list
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task");
    }
  };

  // =========================
  // UPDATE TASK
  // =========================

  const updateTask = async (id, taskData) => {
    try {
      await api.put(`/tasks/update/${id}`, taskData);

      toast.success("Task updated successfully ✏️");
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task");
    }
  };

  // =========================
  // DELETE TASK
  // =========================

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/delete/${id}`);

      toast.success("Task deleted successfully 🗑️");
      fetchTasks();
    } catch (error) {
  toast.error(
      error.response?.data?.message ||
      "Failed to delete task"
    );    }
  };

  // =========================
  // TOGGLE TASK STATUS
  // =========================

  const toggleStatus = async (task) => {
    try {
      await api.put(`/tasks/update/${task._id}`, {
        status: task.status === "Completed" ? "Pending" : "Completed",
      });
      fetchTasks();

       toast.success(
      task.status === "completed"
        ? "Task marked Pending"
        : "Task Completed ✅"
    );
    } catch (error) {
  toast.error("Failed to update status");
    }
  };

  // =========================
  // SEARCH + FILTER LOGIC
  // =========================

  const filteredTasks = tasks.filter((task) => {
    // Search by title
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "all" ? true : task.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // =========================
  // PAGINATION LOGIC
  // =========================

  // Last task index of current page
  const indexOfLastTask = currentPage * tasksPerPage;

  // First task index of current page
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;

  // Tasks to display on current page
  const paginatedTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);

  // Total pages required
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  // =========================
  // CONTEXT PROVIDER
  // =========================
  return (
    <TaskContext.Provider
      value={{
        // Task Data
        tasks,

        // Search & Filter
        searchTerm,
        setSearchTerm,

        filterStatus,
        setFilterStatus,

        // Pagination
        currentPage,
        setCurrentPage,

        totalPages,

        paginatedTasks,

        // API States
        loading,
        error,

        // CRUD Functions
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        toggleStatus,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

//Custom Hook
export const useTask = () => useContext(TaskContext);
