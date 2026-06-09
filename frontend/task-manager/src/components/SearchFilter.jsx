import { useTask } from "../context/TaskContext"

const SearchFilter =() => {
const{
     
    searchTerm,
    setSearchTerm,

setCurrentPage,
 
filterStatus,
    setFilterStatus,

} = useTask();

  // Reset pagination when search changes
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Reset pagination when filter changes
  const handleFilter = (e) => {
    setFilterStatus(e.target.value);
    setCurrentPage(1);
  };

    return(
         <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-lg mb-6 border border-gray-200">

            <div className="grid md:grid-cols-2 gap-4">

              {/* Search Input */}
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={handleSearch}
                className="
                  w-full
                  border-2
                  border-gray-200
                  rounded-xl
                  p-3
                  focus:border-blue-500
                  focus:ring-4
                  focus:ring-blue-200
                  outline-none
                  transition
                "
              />

              {/* Filter Dropdown */}
              <select
                value={filterStatus}
                onChange={handleFilter                }
                className="
                  border-2
                  border-gray-200
                  rounded-xl
                  p-3
                  focus:border-blue-500
                  focus:ring-4
                  focus:ring-blue-200
                  outline-none
                  transition
                "
              >
                <option value="all">
                  All Tasks
                </option>

                <option value="pending">
                  Pending
                </option>

                <option value="completed">
                  Completed
                </option>

              </select>

            </div>

          </div>
    )
}

export default SearchFilter;