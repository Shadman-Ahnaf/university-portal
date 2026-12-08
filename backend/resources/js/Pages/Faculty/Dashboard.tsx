import { BrowserRouter, Route, Routes } from "react-router-dom";

import FacultyLayout from "../../../../../frontend/src/components/faculty/FacultyLayout";

import FacultyDashboard from "../../../../../frontend/src/pages/faculty/Dashboard";
import FacultyCourses from "../../../../../frontend/src/pages/faculty/Courses";
import FacultyStudents from "../../../../../frontend/src/pages/faculty/Students";
import FacultyResults from "../../../../../frontend/src/pages/faculty/Results";

export default function FacultyPortal() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/faculty" element={<FacultyLayout />}>
                    <Route index element={<FacultyDashboard />} />
                    <Route path="courses" element={<FacultyCourses />} />
                    <Route path="students" element={<FacultyStudents />} />
                    <Route path="results" element={<FacultyResults />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}