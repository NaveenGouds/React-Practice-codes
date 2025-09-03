import { useEffect, useReducer, useState} from "react";

 var initialState={likes:0,dislikes:0};

 function reducer(state,action){
    switch(action.type)
    {
        case'like':
        return {likes: parseInt(state.likes) + 1, dislikes:state.dislikes} ;     
        case'dislike':
        return{dislikes: parseInt(state.dislikes) + 1, likes:state.likes};
    }
}


   export default function UseReducerDemo(){

    const [state,dispatch]=useReducer(reducer,initialState)
    const [product,setProduct] =useState({});

    useEffect(()=>{
        fetch("https://fakestoreapi.com/products/2")
        .then(response=>response.json())
        .then(data=>{
            setProduct(data);
        })
    },[])

        function handleLikeClick(){
            dispatch({type:'like'});

        }
        function handleDisLikeclick(){
            dispatch({type:'dislike'});

        }


    return(
        <div className="container-fluid">
            <div className="card p-2 m-2" style={{width:'300px'}}>
              <img src={product.image} className="card-img-top" height="160px"/>
              <div className="card-header">
            <p>{product.title}</p>
            </div>
         <div className="card-footer">
                [{state.likes}] <button className="btn btn-primary" onClick={handleLikeClick}><span className="bi bi-hand-thumbs-up"></span>like</button>
                [{state.dislikes}] <button className="btn btn-danger" onClick={handleDisLikeclick}><span className="bi bi-hand-thumbs-down"></span>dislike</button>
        </div>
          </div>
        </div>
    ) 
   }