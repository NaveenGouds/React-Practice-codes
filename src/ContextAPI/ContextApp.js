import React,{createContext,useState,useEffect} from 'react'
import UserList from './UserList';

// creating Context

export const DataContext = createContext()

function ContextApp() {
    const[data,setData]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchData = async ()=>{
           try{
                const res =  await fetch("https://jsonplaceholder.typicode.com/users");
                if(!res.ok) throw new Error("failed to fetch")
                const result =  await res.json();
              setData(result);
            }catch(err){
                setError(err.message)
            }finally{
                setLoading(false)
            }
      }
       fetchData();
    },[]);
    return(
        <DataContext.Provider value={{data,loading,error}}>
        <div>
           <h2>Data fetching Using useContex</h2>
           <UserList />
        </div>
        </DataContext.Provider>
    )

     
}

export default ContextApp
