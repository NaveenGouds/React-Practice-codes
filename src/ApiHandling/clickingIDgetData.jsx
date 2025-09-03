
import React, { useState,useEffect } from "react";

export function GetDataById(){
    const[data,setData]= useState([]);
    const[selectedId,setSelectedId]=useState(null);
    const[selectedItem,setSelectedItem]=useState(null);

    useEffect(()=>{
        LoadId();
       
    },[]);

    function LoadId(){
        fetch("https://fakestoreapi.com/products")
        .then(response=>response.json())
        .then(info=>setData(info));
    }
     
    function fetchDetails(id){
           fetch(`https://fakestoreapi.com/products/${id}`)  
          .then( response=>response.json())
          .then(item=>{
          setSelectedItem(item);
    })
    }        
     
    function handleSelect(id){
     setSelectedId(id);
     fetchDetails(id);
    }
    return(
         <div style={{display:"flex"}} >
         <div style={{flex:"1",paddingRight:"12px"}}>
            <select onChange={(e)=>handleSelect(parseInt(e.target.value))}>
                <option value="">SelectId</option>
                {
                    data.map((item)=>
                    <option key={item.id} value={item.id}>{item.id}</option>
                    )
                }
            </select>
         </div>

         <div style={{flex:"3"}}>
          {
            selectedItem && (
                <div>
                    <h2>ID:{selectedItem.id}</h2>
                    <p>Title:{selectedItem.title}</p>
                    <p>Price:${selectedItem.price}</p>
                    <p>Description:{selectedItem.description}</p>
                    <img src={selectedItem.image} height="300" width="250" alt={selectedItem.title}/>
                    </div>
            )
          }
         </div>
        </div>
    )
}


{ /* Finding Id by using search box*/}

// import React, { useState, useEffect } from "react";

// export function GetDataById(){
//     const [data, setData] = useState([]);
//     const [selectedItem, setSelectedItem] = useState(null);
//     const [searchInput, setSearchInput] = useState('');

//     useEffect(() => {
//         fetchProducts();
//     }, []);

//     async function fetchProducts() {
//         const response = await fetch("https://fakestoreapi.com/products");
//         const products = await response.json();
//         setData(products);
//     }

//     async function fetchDetailsById(id) {
//         const response = await fetch(`https://fakestoreapi.com/products/${id}`);
//         const item = await response.json();
//         setSelectedItem(item);
//     }

//     function handleSearchInputChange(e) {
//         setSearchInput(e.target.value);
//     }

//     function handleSearch() {
//         const id = parseInt(searchInput);
//         if (!isNaN(id)) {
//             fetchDetailsById(id);
//         } else {
//             alert('Please enter a valid numeric ID.');
//         }
//     }

//     return (
//         <div style={{ display: "flex" }}>
//             <div style={{ flex: "1", paddingRight: "12px" }}>
//                 <input  type="text" value={searchInput} onChange={handleSearchInputChange} placeholder="Enter ID to search" />
//                 <button onClick={handleSearch}>Search</button>
//             </div>
//             <div style={{ flex: "3" }}>
//                 {selectedItem && (
//                     <div>
//                         <h2>ID: {selectedItem.id}</h2>
//                         <p>Title: {selectedItem.title}</p>
//                         <p>Price: ${selectedItem.price}</p>
//                         <p>Description: {selectedItem.description}</p>
//                         <img src={selectedItem.image} height="300" width="250" alt={selectedItem.title}/>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }
