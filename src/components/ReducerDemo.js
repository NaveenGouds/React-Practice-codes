 import { useReducer} from "react";

 var initialState={count:0};

 function reducer(state,action){
    switch(action.type)
    {
        case'like':
        return {count:state.count + 1}      //return is a jump staetment,we dont need a break here
        case'dislike':
        return{count:state.count -1}
    }
}


   export default function ReducerDemo(){

    const [state,dispatch]=useReducer(reducer,initialState)

        function handleLikeClick(){
            dispatch({type:'like'});

        }
        function handleDisLikeclick(){
            dispatch({type:'dislike'});

        }


    return(
        <div className="container-fluid">
            <h2>Likes counter - {state.count}</h2>
            <button onClick={handleLikeClick}>Like</button>
            <button onClick={handleDisLikeclick}>Dislike</button>

        </div>
    )
   }