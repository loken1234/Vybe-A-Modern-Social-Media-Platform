import { createSlice } from "@reduxjs/toolkit";
const userSlice = createSlice({
  name: "user",
  initialState: {
    userData: null,
    suggestedUsers:null,
    profileData:null, 
    following:[],
    searchData: [],
  },
  
  reducers: {
    setUserData: (state, action) => { state.userData = action.payload },

    setSuggestedUsers:(state,action)=>{
      state.suggestedUsers = action.payload
    },
    setProfileData:(state,action)=>{
      state.profileData = action.payload;
    },
    setFollowing:(state,action)=>{
      state.following = action.payload;
    },
    setSearch:(state,action)=>{
      state.searchData = action.payload;
    },
    toogleFollow:(state,action) =>{
      const targetUserId = action.payload ;
      if(state.following.includes(targetUserId)){
        state.following = state.following.filter(id => id != targetUserId);
      }else{
        state.following.push(targetUserId);
      }
    }
  },
});

export const { setUserData , setSuggestedUsers , setProfileData , setFollowing , toogleFollow , setSearch } = userSlice.actions;
export default userSlice.reducer;