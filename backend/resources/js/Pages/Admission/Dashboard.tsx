
import { BrowserRouter, Route, Routes } from "react-router-dom";

import AdmissionLayout from "../../../../../frontend/src/layouts/AdmissionLayout";

import AdmissionDashboard from "../../../../../frontend/src/pages/admission/Dashboard";
import Students from "../../../../../frontend/src/pages/admin/Students/Students";
import AddStudent from "../../../../../frontend/src/pages/admin/Students/AddStudent";
import StudentDetails from "../../../../../frontend/src/pages/admission/StudentDetails";
import AdmissionRecords from "../../../../../frontend/src/pages/admission/AdmissionRecords";

type Department = {
    id: number;
    name: string;
    code: string;
};

type Program = {
    id: number;
    department_id: number;
    name: string;
    code: string;
};

type Semester = {
    id: number;
    name: string;
    term_number: number;
    academic_year: {
        id: number;
        name: string;
    } | null;
};

type Props = {
    departments: Department[];
    programs: Program[];
    semesters: Semester[];
    students: Student[];
    admissionRecords: AdmissionRecord[];
};

type Student = {
  id: string;
  name: string;
  email: string;
  department: string;
  program: string;
  admissionTerm: string;
  status: "Active" | "Inactive";
};
type AdmissionRecord = {
  id: string;
  applicationNumber: string;
  name: string;
  program: string;
  department: string;
  admissionTerm: string;
  admissionDate: string;
  status: "Completed" | "Pending";
};

export default function AdmissionPortal({
    departments,
    programs,
    semesters,
    students,
    admissionRecords,
}: Props) {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/admission" element={<AdmissionLayout />}>
                    <Route index element={<AdmissionDashboard />} />
                    <Route path="students"element={<Students students = {students} departments={departments} />}
/>
                    <Route
                        path="students/add"
                        element={
                            <AddStudent
                                departments={departments}
                                programs={programs}
                                semesters={semesters}
                            />
                        }
                    />
                    <Route path="students/:studentId" element={<StudentDetails />} />
                    <Route
  path="records"
  element={<AdmissionRecords records={admissionRecords} />}
/>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
