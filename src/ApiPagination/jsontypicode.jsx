

import React, { useEffect, useState } from "react";

export function JsonTypiPgntn() {
  const [data, setData] = useState([]);
  const [currentPage,setCurrentPage]=useState(1);
  const usersPerPage =2;

   
  useEffect(()=>{
    loadData();
  },[currentPage]);

  function loadData(){
    fetch(`https://jsonplaceholder.typicode.com/users?_page=${currentPage}&_limit=${usersPerPage}`)
    .then(response => response.json())
    .then(res=>{
        setData(res)
    })
    .catch(error=>{
        console.error('Error in fetching data',error);
    })
  }

  function handleNextPage(){
    setCurrentPage(prevPage=>prevPage+1)
  }
  function handlePrevPage(){
    setCurrentPage(prevPage=>Math.max(prevPage-1,1))
  }
  return (
    <div className="container-fluid">
         {
            data.map(userData=>
            <ol type="1" key={userData.id}>
                <li>{userData.id}</li>
                <li>{userData.username}</li>
                <li>{userData.phone}</li>
            </ol>
            )
         }
         <div>
            <button onClick={handlePrevPage} disabled={currentPage===1}>PrevPage</button>
            <span> Page {currentPage}</span>
            <button onClick={handleNextPage} disabled={currentPage===5}>NextPage</button>
         </div>
    </div>
  );
}
