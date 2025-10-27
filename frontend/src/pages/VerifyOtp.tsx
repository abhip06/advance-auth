import React, { useState, useRef, useEffect } from 'react';
import axios from "../Api";
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/authSlice';
import { toast } from 'react-toastify';

const VerifyOtp: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [otp, setOtp] = useState<string[]>(new Array(6).fill(''));
    const [timer, setTimer] = useState<number>(60);
    const [isTimerActive, setIsTimerActive] = useState<boolean>(true);
    const [otpError, setOtpError] = useState<string>("");
    const inputRefs = useRef<HTMLInputElement[]>([]);

    const dispatch = useDispatch();

    const navigate = useNavigate();
    
    const authStatus = useSelector((state: any) => state.auth.authStatus);

    useEffect(() => {
        if(authStatus){
            navigate("/");
            return;
        }

        if (isTimerActive && timer > 0) {
            const countdown = setInterval(() => {
                setTimer(prev => prev - 1);
            }, 2000);
            return () => clearInterval(countdown);
        } else if (timer === 0) {
            setIsTimerActive(false);
        }
    }, [timer, isTimerActive, authStatus, navigate]);

    const handleChange = (element: HTMLInputElement, index: number) => {
        if (isNaN(Number(element.value))) return;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        // Focus on next input
        if (element.value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && !e.currentTarget.value && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async () => {
        setLoading(true);
        const fullOtp = otp.join('');
        if (fullOtp.length !== 6) {
            setOtpError("Please enter a valid 6-digit OTP.");
            setLoading(false);
            return;
        }

        const data = {
            email: localStorage.getItem("email"),
            otp: fullOtp
        };

        try {
            const response = await axios.post(
                "/api/v1/auth/verify-otp",
                JSON.stringify(data),
                {
                    headers: { "Content-Type": "application/json" },
                }
            );

            if (response.status === 200) {
                dispatch(login(response.data.data.user));
                toast.success(response.data.message);
                localStorage.removeItem("email");
                navigate("/");
            }
        } catch (error: any) {
            toast.error(error.response.data.message);
        } finally {
            setLoading(false);
        }
    };

    const handleResend = () => {
        setTimer(120);
        setIsTimerActive(true);
        // Implement your resend code logic here
        console.log('Resending OTP...');
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <>
            <div className="flex items-center justify-center min-h-[700px] text-gray-800 p-4">
                <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Verify Your Account</h2>
                    <p className="text-gray-500 mb-6">
                        Please enter the 6-digit code sent to your email address.
                    </p>

                    {
                        otpError && <p className="text-red-500 text-sm">{otpError}</p>
                    }

                    <div className="flex justify-center space-x-2 mb-6">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(e.target, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                ref={(el) => {
                                    inputRefs.current[index] = el as HTMLInputElement;
                                }}
                                className="w-12 h-12 text-center text-xl font-bold border border-gray-300 rounded-md p-3 focus:border-orange-500 focus:ring focus:ring-orange-200 focus:ring-opacity-50 outline-none"
                            />
                        ))}
                    </div>

                    <button
                        onClick={handleVerify}
                        className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:scale-105 ease-in-out transition-all cursor-pointer"
                    >
                        Verify Code
                    </button>

                    <div className="mt-6 text-sm text-gray-500">
                        {
                            isTimerActive ? (
                                <p>Enter the code in {timer}s</p>
                            ) : (
                                <p>Oops! Times Up.</p>
                            )
                        }
                        <button
                            onClick={handleResend}
                            className="text-orange-500 font-semibold mt-3 cursor-pointer hover:text-orange-600 focus:outline-none"
                        // disabled={}
                        >
                            Resend Code
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default VerifyOtp;