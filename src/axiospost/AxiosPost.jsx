import React, { useState } from 'react'
import axios from 'axios'

function AxiosPost() {
    const[name,setName]=useState(' ');
    const[responseMsg,setResponseMsg]=useState('')


    const handleSubmit=()=>{
        const data={
            title:'naveen',
            body:'samplebody',
            UserId:1
        };

        axios.post('https://jsonplaceholder.typicode.com/posts',data)
        .then(response=>{
            setResponseMsg('Data submitted successfully');
            console.log('Response:',response.data)
        })
        .catch(error=>{
            console.error('Error submitted:',error);
            setResponseMsg('Failed to submit data.')
        })
    }
  return (
    <div>
      <h1>Submit Data To Api:</h1>
      <input type="text"
       value={name}
        onChange={e=>setName(e.target.value)}
        placeholder='Enter Your Name...'
        />
        <button onClick={handleSubmit}>Submit</button>
        <p>{responseMsg}</p>
    </div>
  )
}

export default AxiosPost
