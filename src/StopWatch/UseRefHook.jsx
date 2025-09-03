import React, { useState, useRef, useEffect } from 'react';

 export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  
  const intervalId = useRef(null);

  const handleStart = () => {
    setRunning(true);
    setPaused(false);
  };

  const handleStop = () => {
    setRunning(false);
    setPaused(true);
  };

  const handleResume = () => {
   // setSeconds(0)
    setRunning(true);
    setPaused(false);
  };

  

  useEffect(() => {

    const handleTick = () => {
        if (running) {
          setSeconds((prevSeconds) => prevSeconds + 1);
        }
      };

    if (running) {
      intervalId.current = setInterval(handleTick, 1000);
    } else if (paused) {
      clearInterval(intervalId.current);
    }
    return () => clearInterval(intervalId.current);
  }, [running, paused]);

  return (
    <div>
      <h2>Stopwatch</h2>
      <p>Time: {seconds} seconds</p>
      <button onClick={handleStart} disabled={running}>Start</button>
      <button onClick={handleStop}>  Stop   </button>
      <button onClick={handleResume} disabled={!paused} > Resume </button>
    </div>
  );
}

