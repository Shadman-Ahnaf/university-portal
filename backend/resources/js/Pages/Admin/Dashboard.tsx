import { BrowserRouter, Route, Routes } from "react-router-dom";

import AdminLayout from "../../../../../frontend/src/components/admin/AdminLayout";

import Dashboard from "../../../../../frontend/src/pages/admin/Dashboard";
import UserManagement from "../../../../../frontend/src/pages/admin/UserManagement";
import Students from "../../../../../frontend/src/pages/admin/Students/Students";
import AddStudent from "../../../../../frontend/src/pages/admin/Students/AddStudent";
import Results from "../../../../../frontend/src/pages/admin/Results/Results";
import Courses from "../../../../../frontend/src/pages/admin/Courses/Courses";
import AddCourse from "../../../../../frontend/src/pages/admin/Courses/AddCourse";
import Faculty from "../../../../../frontend/src/pages/admin/Faculty";
import AddFaculty from "../../../../../frontend/src/pages/admin/AddFaculty";
import Departments from "../../../../../frontend/src/pages/admin/Departments";
import AddDepartment from "../../../../../frontend/src/pages/admin/AddDepartment";
import CourseOfferings from "../../../../../frontend/src/pages/admin/CourseOfferings";
export default function AdminDashboard() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="users" element={<UserManagement />} />
                    <Route path="students" element={<Students />} />
                    <Route path="students/add" element={<AddStudent />} />
                    <Route path="results" element={<Results />} />
                    <Route path="course-offerings" element={<CourseOfferings />} />
                    <Route path="courses" element={<Courses />} />
                    <Route path="courses/add" element={<AddCourse />} />
                    <Route path="courses/:courseId/edit" element={<AddCourse />} />
                    <Route path="faculty" element={<Faculty />} />
                    <Route path="faculty/add" element={<AddFaculty />} />
                    <Route path="departments" element={<Departments />} />
                    <Route path="departments/add" element={<AddDepartment />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}