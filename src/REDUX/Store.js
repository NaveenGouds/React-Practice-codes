
import { createStore } from "redux";


const state={
    balance:0,
    fullName:'',
    mobile:null
}

const userSlice = createSlice({
        name:'user',
        initialState:state, // state coming from above state varible
        reducers:{

          updateMobile:(state,action)=>{
             state.mobile = action.payload 
          },
          updateName:(state,action)=>{
            state.fullName = action.payload 
         },
         withdraw:(state,action)=>{
            state.balance =  state.balance - action.payload 
         },
         deposit:(state,action)=>{
            state.balance =  state.balance + +action.payload 
         }

        }
    })
