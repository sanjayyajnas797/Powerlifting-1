import {createSlice} from '@reduxjs/toolkit'

const initialState={
    users:[]
}

export const userslice=createSlice({
    name:'sanjay',
    initialState,
    reducers:{
        setusers:(state,action)=>{
            state.users.push(action.payload)
        }
    }
})
export const {setusers}=userslice.actions
export default userslice.reducer