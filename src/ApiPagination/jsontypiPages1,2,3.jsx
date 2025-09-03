// import React, { useEffect, useState } from "react";

// export function JsonTypiPgntn1() {
//   const [data, setData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(null);
//   const usersPerPage = 3;
//   const apiUrl = "https://jsonplaceholder.typicode.com/users";

//   useEffect(() => {
//     fetchDataCount();
//     loadData();
//   }, [currentPage]);

//   function fetchDataCount() {
//     fetch(apiUrl)
//       .then((response) => response.json())
//       .then((res) => {
//         const totalUsers = res.length;
//         const totalPages = Math.ceil(totalUsers / usersPerPage);
//         setTotalPages(totalPages);
//       })
//       .catch((error) => {
//         console.error("Error fetching data count", error);
//       });
//   }

//   function loadData() {
//     fetch(`${apiUrl}?_page=${currentPage}&_limit=${usersPerPage}`)
//       .then((response) => response.json())
//       .then((res) => {
//         setData(res);
//       })
//       .catch((error) => {
//         console.error("Error in fetching data", error);
//       });
//   }

//   function handlePageClick(pageNumber) {
//     setCurrentPage(pageNumber);
//   }

//   const renderPageNumbers = () => {
//     const pageNumbers = [];
//     for (let i = 1; i <= totalPages; i++) {
//       pageNumbers.push(
//         <button key={i} onClick={() => handlePageClick(i)} disabled={i === currentPage}>
//           {i}
//         </button>
//       );
//     }
//     return pageNumbers;
//   };

//   return (
//     <div className="container-fluid">
//       {data.map((userData) => (
//         <ol type="1" key={userData.id}>
//           <li>{userData.id}</li>
//           <li>{userData.username}</li>
//           <li>{userData.phone}</li>
//         </ol>
//       ))}
//       <div>
//         <button onClick={() => handlePageClick(currentPage - 1)} disabled={currentPage === 1}>
//           PrevPage
//         </button>
//         {renderPageNumbers()}
//         <button onClick={() => handlePageClick(currentPage + 1)} disabled={currentPage === totalPages}>
//           NextPage
//         </button>
//       </div>
//     </div>
//   );
// }

import React,{useEffect,useState} from "react";

export function JsonTypiPgntn1(){
    const [data,setData]=useState([]);
    const [currentPage,setCurrentPage]=useState(1);
    const [totalPages,setTotalPages]=useState(null);


    const usersPerPage=2;


    const apiUrl='https://jsonplaceholder.typicode.com/users';

    useEffect(()=>{
       loadProducts();
       DataCount();
    },[currentPage]);

function DataCount(){
    fetch(apiUrl)
    .then(response=> response.json())
    .then(res=>{
        const totalUsers = res.length;
        const totalPages = Math.ceil(totalUsers / usersPerPage);
        setTotalPages(totalPages);
    })
}
    function loadProducts(){
        fetch(`${apiUrl}?_page=${currentPage}&_limit=${usersPerPage}`)
            .then(response=> response.json())
            .then(res=>{
                setData(res)
            })
            .catch((error)=>{
                console.error('Error in Fetching Data',error)
            })
        
    }

    function handlePageClick(pageNumber){
        setCurrentPage(pageNumber)
    }
    function renderPageNumbers(){
     const pageNumbers =[];
     for(let i=1;i<=totalPages;i++){ 
        pageNumbers.push(
            <button key={i} onClick={()=>handlePageClick(i)} disabled={i===currentPage}>{i}</button>
        );
     }
     return pageNumbers;
    }
    return(
        <div className="conatiner-fluid">
            {
               data.map(userData=>
              <ul key={userData.id}>
                <li>{userData.username}</li>
                <li>{userData.address.city}</li>
                <li>{userData.phone}</li>
                <li>{userData.email}</li>
              </ul>
            ) 
            }
            <div>
                <button onClick={()=>handlePageClick(currentPage-1)} disabled={currentPage===1}>PrevPages</button>
                {renderPageNumbers()}
                <button onClick={()=>handlePageClick(currentPage+1)} disabled={currentPage===totalPages}>NextPage</button>
            </div>
        </div>
    )
}
