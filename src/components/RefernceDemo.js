
  import { useRef, useState } from "react"

export function ReferenceDemo(){
    const [msg, setMsg] = useState('');
    let m1 = useRef(null);
    let m2 = useRef(null);
    let m3 = useRef(null);

    function Message1(){
        setMsg("Hello !");
    }
    function Message2(){
        setMsg("How are you ?");
    }
    function Message3(){
        setMsg("Welcome to React");
    }

    function handleStartClick(){
        console.log(`Start Click`);
        m1 = setTimeout(Message1, 3000);
        m2.current = setTimeout(Message2, 6000);
        m3 = setTimeout(Message3, 10000);
    }
   

    function handleCancelClick(){
        clearInterval(m2.current);
        console.log('Cancel Clicked');
    }

    return(
        <div className="container-fluid">
            <button className="mt-4" onClick={handleStartClick}>Start</button>
            <button className="mt-4" onClick={handleCancelClick}>Cancel Message 2</button>
            <p className="mt-4 text-center h3">{msg}</p>
        </div>
    )
}