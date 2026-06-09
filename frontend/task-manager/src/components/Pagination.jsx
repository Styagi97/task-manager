import { useTask } from "../context/TaskContext";

const Pagination = () => {
  const { currentPage, setCurrentPage, totalPages } = useTask();

  if (totalPages <= 1) return null;

  return (

    <div className="flex justify-center gap-2 mt-8">
      {/* Previous */}
      <button
        disabled={currentPage === 1}
        onClick={() => 
            setCurrentPage(currentPage - 1)
        }
        className="
          px-4 py-2
          rounded-xl
          bg-white
          shadow
          hover:bg-blue-50
          disabled:opacity-50
        "
      >
        Prev
      </button>

      {/* Page Numbers */}
      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          onClick={() => 
            setCurrentPage(index + 1)}
          className={`px-4 py-2 rounded-xl ${
            currentPage === index + 1
              ? "bg-blue-600 text-white"
              : "bg-white shadow"
          }`}
        >
          {index + 1}
        </button>
      ))}

      {/* Next */}
      <button
        disabled={currentPage === totalPages}
        onClick={() =>
             setCurrentPage(currentPage + 1)
            }
        className="
          px-4 py-2
          rounded-xl
          bg-white
          shadow
          hover:bg-blue-50
          disabled:opacity-50
        "
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
