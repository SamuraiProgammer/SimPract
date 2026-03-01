import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import { lazy, Suspense } from "react";
import Home from '../pages/Home';
import Features from '../pages/Features';
import Pricing from '../pages/Pricing';
import RegisterPage from "../pages/RegisterPage"
import LoginPage from '../pages/LoginPage';
const Specialty = lazy(() => import("../pages/Specialty"))
export default function AppRouter() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
    <BrowserRouter>
      <Routes>
        {/* Public */}
        {/* <Route path="/login" element={<LoginPage />} />
         */}
        
        <Route path="/" element={<AppLayout/>}>
            <Route index element={<Home/>}/>
            <Route path="/features" element={<Features/>} />
            <Route path="/specialty" element={<Specialty/>} />
            <Route path="/pricing" element={<Pricing/>} />
        </Route>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter></Suspense>
  );
}
