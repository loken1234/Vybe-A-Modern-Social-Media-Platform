import { createSlice } from "@reduxjs/toolkit";
const storySlice = createSlice({
  name: "story",
  initialState: {
    storyData: [],
    storyList:null,
    setMyslice: [],
  },
  reducers: {
   setStoryData: (state, action) => { state.storyData = action.payload 
   },
   setStoryList:(state,action)=>{
    state.storyList = action.payload 
   },
   setMyslice: (state, action) => { state.myslice = action.payload },
  },
});

export const { setStoryData , setStoryList , setMyslice} = storySlice.actions;
export default storySlice.reducer;
