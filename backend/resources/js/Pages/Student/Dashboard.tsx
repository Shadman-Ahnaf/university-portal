import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";

import StudentLayout from "../../../../../frontend/src/layouts/StudentLayout";

import Dashboard from "../../../../../frontend/src/pages/student/Dashboard";
import StudentModule from "../../../../../frontend/src/pages/student/StudentModule";
import ParticularInformation from "../../../../../frontend/src/pages/student/ParticularInformation";
import SemesterResults from "../../../../../frontend/src/pages/student/SemesterResults";
import ClassRoutine from "../../../../../frontend/src/pages/student/ClassRoutine";
import ExamRoutine from "../../../../../frontend/src/pages/student/ExamRoutine";
import BusSchedule from "../../../../../frontend/src/pages/student/BusSchedule";
import CompletedCourses from "../../../../../frontend/src/pages/student/CompletedCourses";
import CISForm from "../../../../../frontend/src/pages/student/CISForm";

import CourseRegistrationCompletedCourses from "../../../../../frontend/src/pages/course-registration/CompletedCourses";
import FacultyLists from "../../../../../frontend/src/pages/course-registration/FacultyLists";
import CourseSchedule from "../../../../../frontend/src/pages/course-registration/CourseSchedule";
import CourseEnrollment from "../../../../../frontend/src/pages/course-registration/CourseEnrollment";
import EnrolledCourses from "../../../../../frontend/src/pages/course-registration/EnrolledCourses";

import PaymentHome from "../../../../../frontend/src/pages/payment/PaymentHome";
import Transactions from "../../../../../frontend/src/pages/payment/Transactions";
import OtherFeeTransactions from "../../../../../frontend/src/pages/payment/OtherFeeTransactions";

export default function StudentPortal() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/student"
                    element={
                        <StudentLayout>
                            <Outlet />
                        </StudentLayout>
                    }
                >
                    <Route index element={<Dashboard />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="particular-information" element={<ParticularInformation />} />
                    <Route path="results" element={<SemesterResults />} />
                    <Route path="cis" element={<SemesterResults />} />
                    <Route path="cis/:courseCode/:section" element={<CISForm />} />
                    <Route path="class-routine" element={<ClassRoutine />} />
                    <Route path="exam-routine" element={<ExamRoutine />} />
                    <Route path="bus-schedule" element={<BusSchedule />} />
                    <Route path="completed-courses" element={<CompletedCourses />} />

                    <Route path="course-registration">
                        <Route index element={<CourseEnrollment />} />
                        <Route path="enrolled-courses" element={<EnrolledCourses />} />
                        <Route path="completed-courses" element={<CourseRegistrationCompletedCourses />} />
                        <Route path="faculty-lists" element={<FacultyLists />} />
                        <Route path="schedule" element={<CourseSchedule />} />
                    </Route>

                    <Route path="payment">
                        <Route index element={<PaymentHome />} />
                        <Route path="transactions" element={<Transactions />} />
                        <Route path="other-fee-transactions" element={<OtherFeeTransactions />} />
                    </Route>

                    <Route path=":module" element={<StudentModule />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}