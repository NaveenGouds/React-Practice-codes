import React, { useState, useEffect } from 'react';

// Component for Pagination and Search
const PaginationFilter = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recordsPerPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');


  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setTodos(data);
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
    const result = todos.find((todo) =>
      todo.username.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (result) {
      const recordIndex = todos.indexOf(result);
      const page = Math.ceil((recordIndex + 1) / recordsPerPage); // Calculate the page number
      setCurrentPage(page); // Navigate to the page where the result is found
    }
  };

  // Calculate the current records for the current page
  const currentRecords = todos.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  // Render loading or the todo items with pagination
  return (
    <div className='container-fluid'>
      <h2>Todos with Pagination & Search</h2>

      {/* Search input */}
     <div>
     <input
        type="text"
        className='form-control w-25'
        placeholder="Search todos"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button className='btn btn-dark' onClick={handleSearch}>Search</button>

     </div>
      {/* Loading spinner while fetching data */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {/* Display current page's todos */}
          <ul>
            {currentRecords.map((todo) => (
              <li key={todo.id}>{todo.username}</li>
            ))}
          </ul>

          {/* Pagination Controls */}
          <div>
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span> Page {currentPage} </span>
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage * recordsPerPage >= todos.length}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default PaginationFilter;
