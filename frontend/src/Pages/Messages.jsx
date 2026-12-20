import React from 'react'
import { MdOutlineKeyboardBackspace } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import OnlineUser from '../components/OnlineUser';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../redux/messageSlice';
import dp from "../../public/dpimage.webp";
function Messages() {
  const navigate = useNavigate();
  const { suggestedUsers } = useSelector(state => state.user);
  const { onlineUsers } = useSelector(state => state.socket);
  const { prevChatUsers, selectedUsers } = useSelector(state => state.message);
  const dispatch = useDispatch();
  return (
    <div className="w-full min-h-[100vh] flex flex-col bg-black gap-[20px] p-[10px]">
      <div className="w-full h-[80px] flex items-center gap-[20px] px-[20px] ">
        <MdOutlineKeyboardBackspace className="h-[25px] w-[25px] cursor-pointer text-white lg:hidden" onClick={() => navigate(`/`)} />
        <h1 className="text-white text-[20px] font-semibold">Messages</h1>
      </div>
      <div className="w-full h-[80px] flex gap-[20px] justify-start items-center overflow-x-auto p-[20px] border-b-2 border-gray-800">
        {suggestedUsers?.users?.map((user, index) => {
          if (onlineUsers?.includes(user?._id)) {
            return <OnlineUser user={user} key={index} />
          }
        })}
      </div>

      <div className="w-full h-full overflow-auto flex flex-col gap-[20px]">
        {prevChatUsers?.map((user, index) => {
          return (
            <div
              key={index}
              className="text-white cursor-pointer w-full flex items-center gap-[15px] p-[10px] hover:bg-gray-900 rounded-lg transition"
              onClick={() => {
                dispatch(setSelectedUser(user));
                navigate("/messageArea");
              }}
            >
              {onlineUsers.includes(user._id) ? (
                <OnlineUser user={user} />
              ) : (
                <div className="w-[60px] h-[60px] border-2 border-black rounded-full overflow-hidden">
                  <img
                    src={user?.profileImage || dp}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="flex flex-col">
                <div className="text-white text-[17px] font-semibold">
                  {user.userName}
                </div>

                {onlineUsers?.includes(user._id) && (
                  <div className="text-blue-500 text-[14px]">Active Now</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default Messages