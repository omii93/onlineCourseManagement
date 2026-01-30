import React from 'react';
import { Routes, Route } from "react-router-dom";

import Home from "../pages/user/Home";
import CourseDetails from '../pages/user/CourseDetails';
import MyCourses from "../pages/user/MyCourses";

import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AddCourse from "../pages/admin/AddCourse";
import EditCourse from "../pages/admin/EditCourse";
import ManageCourses from "../pages/admin/ManageCourse";

import ProtectedRoute from "../utils/ProtectedRoute";

const AppRoutes = ({ user, setUser }) => {
    return (
        <Routes>
            {/* Landing / default route */}
            <Route path="/" element={
                <ProtectedRoute user={user}>
                    {user?.role === "ADMIN" ? <AdminDashboard /> : <Home />}
                </ProtectedRoute>
            } />

            {/* USER Routes */}
            <Route
                path="/courses/:courseId"
                element={
                    <ProtectedRoute role="USER">
                        <CourseDetails />
                    </ProtectedRoute>
                }
            />

            <Route path="/my-courses" element={
                <ProtectedRoute  role="USER">
                    <MyCourses />
                </ProtectedRoute>
            } />

            {/* Auth Routes */}
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login setUser={setUser} />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={
                <ProtectedRoute user={user} role="ADMIN">
                    <AdminDashboard />
                </ProtectedRoute>
            } />
            <Route path="/admin/add-course" element={
                <ProtectedRoute user={user} role="ADMIN">
                    <AddCourse />
                </ProtectedRoute>
            } />
            <Route path="/admin/edit-course/:courseId" element={
                <ProtectedRoute user={user} role="ADMIN">
                    <EditCourse />
                </ProtectedRoute>
            } />
            <Route path="/admin/manage-courses" element={
                <ProtectedRoute user={user} role="ADMIN">
                    <ManageCourses />
                </ProtectedRoute>
            } />

            
            <Route path="*" element={<h2 className="text-center mt-5">Page Not Found</h2>} />
        </Routes>
    );
};

export default AppRoutes;
