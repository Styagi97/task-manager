import { useCallback, useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import DashboardHeader from "../components/DashboardHeader";
import StatsCards from "../components/StatsCards";
import SearchFilter from "../components/SearchFilter";
import TaskList from "../components/TaskList";
import Pagination from "../components/Pagination";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyTasks";
import TaskForm from "../components/TaskForm";

import TaskModal from "./TaskModal";

import { useTask } from "../context/TaskContext";

const Dashboard = () => {
const {
paginatedTasks,
fetchTasks,
loading,
error,
} = useTask();

// Create Modal
const [showCreateModal, setShowCreateModal] =
useState(false);

// Edit Modal
const [showEditModal, setShowEditModal] =
useState(false);

const [editTask, setEditTask] =
useState(null);

// Fetch tasks on page load
useEffect(() => {
fetchTasks();
}, []);

// Open Edit Modal
const handleEdit = useCallback((task) => {
setEditTask(task);
setShowEditModal(true);
}, []);

return (
<>
 <Navbar />

   <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100">

    <div className="max-w-6xl mx-auto p-6">

      {/* Dashboard Header */}
      <DashboardHeader />

      {/* Statistics Cards */}
      <StatsCards />

      {/* Search + Filter */}
      <SearchFilter />

      {/* Task Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            All Tasks
          </h2>

          <p className="text-gray-500">
            Manage and organize your tasks
          </p>
        </div>

        <button
          onClick={() =>
            setShowCreateModal(true)
          }
          className="
          px-6
          py-3
          rounded-xl
          bg-gradient-to-r
          from-blue-600
          to-purple-600
          text-white
          font-semibold
          shadow-lg
          hover:scale-105
          transition
          "
        >
          + New Task
        </button>

      </div>

      {/* Create Task Modal */}
      <TaskModal
        isOpen={showCreateModal}
        onClose={() =>
          setShowCreateModal(false)
        }
        title="Create New Task"
      >
        <TaskForm
          onSuccess={() =>
            setShowCreateModal(false)
          }
        />
      </TaskModal>

      {/* Edit Task Modal */}
      <TaskModal
        isOpen={
          showEditModal && !!editTask
        }
        onClose={() => {
          setShowEditModal(false);
          setEditTask(null);
        }}
        title="Edit Task"
      >
        <TaskForm
          editTask={editTask}
          setEditTask={setEditTask}
          onSuccess={() => {
            setShowEditModal(false);
            setEditTask(null);
          }}
        />
      </TaskModal>

      {/* Loading */}
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="bg-red-100 text-red-700 p-4 rounded-xl">
          {error}
        </div>
      ) : paginatedTasks.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Task List */}
          <TaskList
            tasks={paginatedTasks}
            onEdit={handleEdit}
          />

          {/* Pagination */}
          <Pagination />
        </>
      )}

    </div>

  </div>
</>
 
);
};

export default Dashboard;
