
import React,{useRef, useState,useEffect} from "react";

export function PracUseRef(){
  const [seconds,setSeconds]=useState(0);
  const[running,setRunning]=useState(false);
  const[paused,setPaused]=useState(false);

  const IntervalId = useRef(null);

  function handleStart(){
    setRunning(true);
    setPaused(false);
  }
  function handleStop(){
    setRunning(false);
    setPaused(true);
  }
  function handleResume(){
        setRunning(true);
        setPaused(false);   
  }

        useEffect(()=>{
        const handleTick=()=>{
            if(running){
                setSeconds((Prevseconds)=>Prevseconds+1)
            }
        };
        if(running){
             IntervalId.current= setInterval(handleTick,1000)
        } else if(paused){
             clearInterval(IntervalId.current)
        }
        return ()=>clearInterval(IntervalId.current)
      },[running,paused]);
    return(
        <div>
            <h2>Stop Watch</h2>
            <p>Time:{seconds} seconds</p>
            <button onClick={handleStart}>Start</button>
            <button onClick={handleStop}>Stop</button>
            <button onClick={handleResume}>Resume</button>
        </div>
    )
}