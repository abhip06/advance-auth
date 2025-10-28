import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { login, logout } from "./features/authSlice";
import axios from "./Api";

import Layout from "./Layout";
import Loader from "./components/Loader";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import VerifyEmail from "./pages/VerifyEmail";
import VerificationSuccess from "./pages/EmailVerification";
import MyAccount from "./pages/MyAccount";
import Dashboard from "./pages/Dashboard";

function App() {

  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();

  const fetchUserData = async () => {
    try {
      const response: any = await axios.get(
        "/api/v1/users/me",
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (response.data?.statusCode === 200) {
        dispatch(login(response.data.data.user));
      } else {
        dispatch(logout());
      }
    } catch (error: any) {
      dispatch(logout());

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUserData();
  }, []);

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Layout />}>
        <Route path="" element={<Home />} />
        <Route path="sign-up" element={<Register />} />
        <Route path="sign-in" element={<Login />} />
        <Route path="verify-email" element={<VerifyEmail />} />
        <Route path="verify-account" element={<VerifyOtp />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="about" element={<About />} />
        <Route path="verify/token/:token" element={<VerificationSuccess />} />
        <Route path="my-account" element={<MyAccount />} />
        <Route path="admin/dashboard" element={<Dashboard />} />
      </Route>
    )
  )

  return loading ? (
    <Loader />
  ) : (
    <RouterProvider router={router} />
  )
}

export default App
