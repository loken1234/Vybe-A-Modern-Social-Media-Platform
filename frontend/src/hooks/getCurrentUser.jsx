import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios';
import { setUserData } from '../redux/userSlice';
import {  setMyslice } from '../redux/storySlice';
import { serverUrl } from '../App';

function getCurrentUser() {
 const dispatch = useDispatch();
 const {userData} = useSelector(state=>state.user);
 const {storyData} = useSelector(state=>state.story);
 useEffect(() => {

   const fetchUser = async()=>{
    
    try{
      const result = await axios.get(`${serverUrl}/api/user/current`,{withCredentials:true});
      dispatch(setUserData(result.data));
      dispatch(setMyslice(result.data.story));
    }catch(error){
      console.log(error);
    }
   }

   fetchUser()

 },[storyData])
}

export default getCurrentUser
