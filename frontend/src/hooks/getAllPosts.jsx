import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios';
import { setPostData } from '../redux/postSlice';
import { serverUrl } from '../App';

function getAllPosts() {
 const dispatch = useDispatch();
 const {userData} = useSelector(state=>state.user);

 useEffect(() => {
      
   const fetchPost = async()=>{
    
    try{
      const result = await axios.get(`${serverUrl}/api/post/getAll`,{withCredentials:true});
      dispatch(setPostData(result?.data?.posts));
     
    }catch(error){
      console.log(error);
    }
   }

   fetchPost()

 },[dispatch,userData])
}

export default getAllPosts
