import { BrowserRouter, Route, Routes } from "react-router-dom";
import DepartmentAdminLayout from "../../../../../frontend/src/components/department-admin/DepartmentAdminLayout";
import Dashboard from "../../../../../frontend/src/pages/department-admin/Dashboard";
import Students from "../../../../../frontend/src/pages/department-admin/Students";
import Faculty from "../../../../../frontend/src/pages/department-admin/Faculty";
import Courses from "../../../../../frontend/src/pages/department-admin/Courses";
import CourseAssignments from "../../../../../frontend/src/pages/department-admin/CourseAssignments";
import AcademicOverview from "../../../../../frontend/src/pages/department-admin/AcademicOverview";
import CourseOfferings from "../../../../../frontend/src/pages/department-admin/CourseOfferings";
export default function DepartmentAdminPortal() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/department-admin" element={<DepartmentAdminLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="students" element={<Students />} />
                    <Route path="faculty" element={<Faculty />} />
                    <Route path="courses" element={<Courses />} />
                    <Route path="course-assignments" element={<CourseAssignments />} />
                    <Route path="academic-overview" element={<AcademicOverview />} />
                    <Route path="course-offerings" element={<CourseOfferings />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}