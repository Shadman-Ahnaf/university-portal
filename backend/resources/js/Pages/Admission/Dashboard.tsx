import { BrowserRouter, Route, Routes } from "react-router-dom";

import AdmissionLayout from "../../../../../frontend/src/layouts/AdmissionLayout";

import AdmissionDashboard from "../../../../../frontend/src/pages/admission/Dashboard";
import Students from "../../../../../frontend/src/pages/admin/Students/Students";
import AddStudent from "../../../../../frontend/src/pages/admin/Students/AddStudent";
import StudentDetails from "../../../../../frontend/src/pages/admission/StudentDetails";
import AdmissionRecords from "../../../../../frontend/src/pages/admission/AdmissionRecords";

export default function AdmissionPortal() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/admission" element={<AdmissionLayout />}>
                    <Route index element={<AdmissionDashboard />} />
                    <Route path="students" element={<Students />} />
                    <Route path="students/add" element={<AddStudent />} />
                    <Route path="students/:studentId" element={<StudentDetails />} />
                    <Route path="records" element={<AdmissionRecords />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}