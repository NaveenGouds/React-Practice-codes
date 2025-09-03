
import React,{useState,useEffect} from "react";

export function ApiPgn(){
     
    const[data,setData]=useState([]);
    const[currentPage,setCurrentPage] = useState(1);
    const[totalPages,setTotalPages] = useState(0);
    const usersPerPage =2;
    
    const apiUrl='https://jsonplaceholder.typicode.com/users';

    useEffect(()=>{
        loadProducts();
          dataCount();
    },[currentPage]);
    
    function dataCount(){
         fetch(apiUrl)
        .then(response =>response.json())
        .then(response=>{
               const totalusers = response.length;
               const totalPages = Math.ceil(totalusers / usersPerPage)
               setTotalPages(totalPages);
        })
    }
    function loadProducts(){
            fetch(`${apiUrl}?_page=${currentPage}&_limit=${usersPerPage}`)
           .then(response =>response.json())
           .then(response=>{
              setData(response)
           })
           .catch((error)=>{
            console.log('Error in fetching Data',error);
           })
    }

    function handlePageClick(pageNumber){
         setCurrentPage(pageNumber);
    }
    
    function renderPageNumbers(){
        const pageNumbers =[];
        for(let i=1;i<=totalPages;i++){
                   pageNumbers.push(
                    <button onClick={()=>handlePageClick(i)} disabled={i===currentPage}>{i}</button>
                   )
        }
        return pageNumbers;
    }

    return(
        <div>
            <table>
                  <thead>
                    <tr>
                        <th>Id</th>
                        <th>username</th>
                        <th>email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                        data.map((item,index)=>
                       <tr key={index}>
                         <th>{item.id}</th>
                         <th>{item.username}</th>
                         <th>{item.email}</th>
                       </tr> 
                        
                        )
                    }
                  </tbody>
            </table>
            <div>
                <button onClick={()=>handlePageClick(currentPage-1)} disabled={currentPage===1}>prevsPage</button>
                {renderPageNumbers()}
                <button  onClick={()=>handlePageClick(currentPage+1)} disabled={currentPage===totalPages}>NextPage</button>
            </div>
          
        </div>
    )
}