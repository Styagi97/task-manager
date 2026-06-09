const TaskModal = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="
      fixed inset-0
      bg-black/50
      flex items-center
      justify-center
      z-50
      "
    >
      <div
        className="
        bg-white
        rounded-3xl
        shadow-xl
        p-6
        w-full
        max-w-2xl
        relative
        "
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="
          absolute
          top-4
          right-4
          text-gray-500
          text-xl
          "
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-6">
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
};

export default TaskModal;