import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useTask } from "../context/TaskContext";

/**
 * Handles:
 * - Create Task
 * - Edit Task
 */

const TaskForm = ({ editTask, setEditTask, onSuccess }) => {
  const { createTask, updateTask } = useTask();

  // ---------------- Validation Schema ----------------
  const TaskSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
  });

  // ---------------- Initial Values ----------------
  const initialValues = {
    title: editTask?.title || "",
    description: editTask?.description || "",
  };

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={TaskSchema}
      onSubmit={async (values, { resetForm, setSubmitting }) => {
        try {
          // ---------------- EDIT MODE ----------------
          if (editTask) {
            await updateTask(editTask._id, values);
            setEditTask(null);
          }
          // ---------------- CREATE MODE ----------------
          else {
            await createTask(values);
          }

          resetForm();

          if (onSuccess) onSuccess();
        } catch (err) {
          console.error("Task submit error:", err);
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting, errors, touched }) => (
        <Form className="bg-white shadow-lg rounded-xl p-6 space-y-4">

          {/* ---------------- TITLE ---------------- */}
          <div>
            <Field
              name="title"
              placeholder="Task Title"
              className="w-full border p-3 rounded-lg"
            />
            {errors.title && touched.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
          </div>

          {/* ---------------- DESCRIPTION ---------------- */}
          <div>
            <Field
              as="textarea"
              name="description"
              placeholder="Task Description"
              className="w-full border p-3 rounded-lg"
              rows={4}
            />
            {errors.description && touched.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description}
              </p>
            )}
          </div>

          {/* ---------------- SUBMIT BUTTON ---------------- */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full px-5 py-2 rounded-lg text-white font-semibold transition ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting
              ? "Saving..."
              : editTask
              ? "Update Task"
              : "Add Task"}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default TaskForm;