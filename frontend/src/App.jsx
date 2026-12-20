import React, { useEffect } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import SignUp from './Pages/SignUp'
import SignIn from './Pages/SignIn'
import ForgotPassword from './Pages/ForgotPassword'
import Home from './Pages/Home'
import { useDispatch, useSelector } from 'react-redux'
import getCurrentUser from './hooks/getCurrentUser'
import getSuggestedUsers from './hooks/getSuggestedUser'
import Profile from './Pages/Profile'
import EditProfile from './Pages/EditProfile'
import Upload from './Pages/Upload'
import getAllPosts from './hooks/getAllPosts'
import Loops from './Pages/Loops'
import getAllLoops from './hooks/getAllLoops'
import Story from './Pages/Story'
import getAllStories from './hooks/getAllStories'
import Messages from './Pages/Messages'
import MessageArea from './Pages/MessageArea'
import { io } from 'socket.io-client';
import { setOnlineUsers, setSocket } from './redux/socketSlice'
import getPrevChatUsers from './hooks/getPrevChatUsers'
import Search from './Pages/Search'
export const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:8000';
function App() {

  getCurrentUser();
  getSuggestedUsers();
  getAllPosts();
  getAllLoops();
  getAllStories();
  getPrevChatUsers();
  const { userData } = useSelector((state) => state.user);
  const { socket } = useSelector((state) => state.socket);
  const dispatch = useDispatch();

 useEffect(() => {
  if (userData) {
    const socketIo = io(serverUrl, {
      query: {
        userId: userData.user._id
      }
    });

    dispatch(setSocket(socketIo));

    socketIo.on("getOnlineUsers", (users) => {
      dispatch(setOnlineUsers(users));
    });

    return () => {
      socketIo.disconnect();
    };

  } else {
    if (socket) {
      socket.disconnect();
      dispatch(setSocket(null));
    }
  }

}, [userData]);

  return (
    <Routes>
      <Route path='/signup' element={!userData ? <SignUp /> : <Navigate to={'/'} />} />
      <Route path='/signin' element={!userData ? <SignIn /> : <Navigate to={'/'} />} />
      <Route path='/' element={userData ? <Home /> : <Navigate to={'/signin'} />} />
      <Route path='/profile/:userName' element={userData ? <Profile></Profile> : <Navigate to={'/signin'} />} />
      <Route path='/story/:userName' element={userData ? <Story></Story> : <Navigate to={'/signin'} />} />
      <Route path='/uploads' element={userData ? <Upload></Upload> : <Navigate to={'/signin'} />} />
      <Route path='/search' element={userData ? <Search></Search> : <Navigate to={'/signin'} />} />
      <Route path='/editprofile' element={userData ? <EditProfile></EditProfile> : <Navigate to={'/signin'} />} />
      <Route path='/messages' element={userData ? <Messages /> : <Navigate to={'/signin'} />} />
      <Route path='/messageArea' element={userData ? <MessageArea /> : <Navigate to={'/signin'} />} />
      <Route path='/forgot-password' element={!userData ? <ForgotPassword /> : <Navigate to={'/'} />} />
      <Route path='/loops' element={userData ? <Loops></Loops> : <Navigate to={'/signin'} />} />
    </Routes>
  )
}

export default App