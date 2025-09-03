

import React from "react";
import { useReducer } from "react";

var initialState={count:0};

function reducer(state,action)
{
    switch(action.type){
        case'like':
        return {count:state.count + 1}
        case'dislike':
        return {count:state.count - 1}
    }
    }

    export default function ReducerDemoPractice(){
        const[state,dispatch]=useReducer(reducer,initialState);

        function handleIncClick(){
            dispatch({type:'like'});
        }
        function handleDecClick(){
            dispatch({type:'dislike'});
        }
        return(
        <div className="conatainer-fluid">
            <h2>Likes counter - {state.count}</h2>
            <button onClick={handleIncClick}>Inc</button>
            <button onClick={handleDecClick}>Dec</button>

         </div>
            )
    }