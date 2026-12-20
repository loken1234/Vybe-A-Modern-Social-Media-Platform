
import axios from 'axios';
import React, { useState } from 'react'
import ClipLoader from 'react-spinners/ClipLoader';
import { setUserData } from '../redux/userSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';

function ForgotPassword() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1); // FIX 1
  const [inputClicked, setInputClicked] = useState({
    email: false,
    otp: false,
    newPassword: false,
    confirmNewPassword: false,
  });

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleStep1 = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/sendOtp`,
        { email },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      setStep(2);
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStep2 = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verifyOtp`,
        { email, otp },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      setStep(3);
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStep3 = async () => {
    if (newPassword !== confirmNewPassword) {
      return setError("Password doesn't match !");
    }
    setError("");
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/resetPassword`,
        { email, password: newPassword },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      navigate('/singin');
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFocus = (field) => {
    console.log(field);
    setInputClicked((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field, value) => {
    if (!value) setInputClicked((prev) => ({ ...prev, [field]: false }));
  };

  return (
    <div className="w-full h-screen bg-linear-to-b from-black to-gray-900 flex justify-center items-center">

      {/* STEP 1 */}
      {step === 1 && (
        <div className="w-[90%] max-w-125 h-125 bg-white rounded-2xl flex justify-center items-center flex-col">

          <h2 className="text-[30px] font-semibold">Forgot Password</h2>

          <div className="relative w-[90%] mt-7.5">
            <label
              htmlFor="email"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.email || email
                  ? '-top-2.5 text-sm text-gray-600'
                  : 'top-3 text-gray-500'
                }`}
            >
              Enter Your Email
            </label>

            <input
              id="email"
              type="email"
              onFocus={() => handleFocus('email')}
              onBlur={(e) => handleBlur('email', e.target.value)}
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>

          {error && <p className="text-red-500 mt-2">{error}</p>}
          <button
            className="w-[90%] h-12.5 mt-6 bg-black text-white font-semibold rounded-2xl hover:bg-gray-800 transition flex justify-center items-center" onClick={handleStep1}
            disabled={loading}
          >
            {loading ? <ClipLoader color="white" size={30} /> : 'Send OTP'}
          </button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="w-[90%] max-w-125 h-125 bg-white rounded-2xl flex justify-center items-center flex-col">

          <h2 className="text-[30px] font-semibold">Forgot Password</h2>

          <div className="relative w-[90%] mt-7.5">
            <label
              htmlFor="otp"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.otp || otp
                  ? '-top-2.5 text-sm text-gray-600'
                  : 'top-3 text-gray-500'
                }`}
            >
              Enter OTP
            </label>

            <input
              id="otp"
              type="text"
              onFocus={() => handleFocus('otp')}
              onBlur={(e) => handleBlur('otp', e.target.value)}
              onChange={(e) => setOtp(e.target.value)}
              value={otp}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>

          {error && <p className="text-red-500 mt-2">{error}</p>}
          <button
            className="w-[90%] h-12.5 mt-6 bg-black text-white font-semibold rounded-2xl hover:bg-gray-800 transition flex justify-center items-center" onClick={handleStep2}
            disabled={loading}
          >
            {loading ? <ClipLoader color="white" size={30} /> : 'Submit'}
          </button>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="w-[90%] max-w-125 h-125 bg-white rounded-2xl flex justify-center items-center flex-col">

          <h2 className="text-[30px] font-semibold">Reset Password</h2>

          <div className="relative w-[90%] mt-7.5">
            <label
              htmlFor="newPassword"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.newPassword || newPassword
                  ? '-top-2.5 text-sm text-gray-600'
                  : 'top-3 text-gray-500'
                }`}
            >
              Enter New Password
            </label>

            <input
              id="newPassword"
              type="text"
              onFocus={() => handleFocus('newPassword')}
              onBlur={(e) => handleBlur('newPassword', e.target.value)}
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>

          <div className="relative w-[90%] mt-7.5">
            <label
              htmlFor="confirmNewPassword"
              className={`absolute left-5 bg-white px-1 transition-all duration-200 ${inputClicked.confirmNewPassword || confirmNewPassword
                  ? '-top-2.5 text-sm text-gray-600'
                  : 'top-3 text-gray-500'
                }`}
            >
              Enter Confirm New Password
            </label>

            <input
              id="confirmNewPassword"
              type="text"
              onFocus={() => handleFocus('confirmNewPassword')}
              onBlur={(e) => handleBlur('confirmNewPassword', e.target.value)}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              value={confirmNewPassword}
              className="w-full h-12.5 border-2 border-black rounded-2xl px-5 outline-none focus:border-gray-700 transition"
              required
            />
          </div>
          {error && <p className="text-red-500 mt-2">{error}</p>}
          <button
            className="w-[90%] h-12.5 mt-6 bg-black text-white font-semibold rounded-2xl hover:bg-gray-800 transition flex justify-center items-center" onClick={handleStep3}
            disabled={loading}>
            {loading ? <ClipLoader color="white" size={30} /> : 'Reset Password'}
          </button>
        </div>
      )}

    </div>
  );
}

export default ForgotPassword;
