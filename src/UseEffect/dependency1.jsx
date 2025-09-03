import React,{useEffect,useState} from "react";

export default function Dependency() {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Effect is running", count);
        setCount(count + 1); 
    },[]);
  
  return (
    <div className="App">
        <h1>Count: {count}</h1>
    </div>
  );
}
