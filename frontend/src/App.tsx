import { BrowserRouter, Navigate, Route, Routes, Outlet } from "react-router-dom";

import Login from "./pages/auth/Login";
import UserManagement from "./pages/admin/UserManagement";
import StudentLayout from "./layouts/StudentLayout";
import Dashboard from "./pages/student/Dashboard";
import StudentModule from "./pages/student/StudentModule";
import ParticularInformation from "./pages/student/ParticularInformation";
import SemesterResults from "./pages/student/SemesterResults";
import ClassRoutine from "./pages/student/ClassRoutine";
import ExamRoutine from "./pages/student/ExamRoutine";
import BusSchedule from "./pages/student/BusSchedule";
import CompletedCourses from "./pages/student/CompletedCourses";
import CISForm from "./pages/student/CISForm";
import Results from "./pages/admin/Results/Results";
import CourseRegistrationCompletedCourses from "./pages/course-registration/CompletedCourses";
import FacultyLists from "./pages/course-registration/FacultyLists";
import CourseSchedule from "./pages/course-registration/CourseSchedule";
import CourseEnrollment from "./pages/course-registration/CourseEnrollment";
import EnrolledCourses from "./pages/course-registration/EnrolledCourses";
import AdmissionLayout from "./layouts/AdmissionLayout";
import AdmissionDashboard from "./pages/admission/Dashboard";
import PaymentHome from "./pages/payment/PaymentHome";
import Transactions from "./pages/payment/Transactions";
import OtherFeeTransactions from "./pages/payment/OtherFeeTransactions";
import AddFaculty from "./pages/admin/AddFaculty";
import AddDepartment from "./pages/admin/AddDepartment";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import Students from "./pages/admin/Students/Students";
import AddStudent from "./pages/admin/Students/AddStudent";
import Faculty from "./pages/admin/Faculty";
import Departments from "./pages/admin/Departments";
import Courses from "./pages/admin/Courses/Courses";
import AddCourse from "./pages/admin/Courses/AddCourse";
import AdmissionRecords from "./pages/admission/AdmissionRecords";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login role="student" />} />
        <Route path="/admin-login" element={<Login role="admin" />} />

        {/* Student Portal - One Shared Layout and Sidebar */}
        <Route
          path="/student"
          element={
            <StudentLayout>
              <Outlet />
            </StudentLayout>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route
            path="particular-information"
            element={<ParticularInformation />}
          />
          <Route path="results" element={<SemesterResults />} />

          <Route path="cis" element={<SemesterResults />} />
          <Route
            path="cis/:courseCode/:section"
            element={<CISForm />}
          />

          <Route path="class-routine" element={<ClassRoutine />} />
          <Route path="exam-routine" element={<ExamRoutine />} />
          <Route path="bus-schedule" element={<BusSchedule />} />
          <Route
            path="completed-courses"
            element={<CompletedCourses />}
          />

          {/* Course Registration Subsections */}
          <Route path="course-registration">
            <Route index element={<CourseEnrollment />} />
            <Route
              path="enrolled-courses"
              element={<EnrolledCourses />}
            />
            <Route
              path="completed-courses"
              element={<CourseRegistrationCompletedCourses />}
            />
            <Route path="faculty-lists" element={<FacultyLists />} />
            <Route path="schedule" element={<CourseSchedule />} />
          </Route>

          {/* Payment Subsections */}
          <Route path="payment">
            <Route index element={<PaymentHome />} />
            <Route path="transactions" element={<Transactions />} />
            <Route
              path="other-fee-transactions"
              element={<OtherFeeTransactions />}
            />
          </Route>

          {/* Other existing student modules */}
          <Route path=":module" element={<StudentModule />} />
        </Route>
<Route path="/admin" element={<AdminLayout />}>
  <Route index element={<AdminDashboard />} />
  <Route path="users" element={<UserManagement />} />
  <Route path="students" element={<Students />} />
  <Route path="students/add" element={<AddStudent />} />
  <Route path="results" element={<Results />} />
  <Route path="courses" element={<Courses />} />
<Route path="courses/add" element={<AddCourse />} />
<Route path="courses/:courseId/edit" element={<AddCourse />} />
  <Route path="faculty" element={<Faculty />} />
  <Route path="faculty/add" element={<AddFaculty />} />

  <Route path="departments" element={<Departments />} />
  <Route path="departments/add" element={<AddDepartment />} />
</Route>
<Route path="/admission" element={<AdmissionLayout />}>
  <Route index element={<AdmissionDashboard />} />
  <Route path="students" element={<Students />} />
  <Route path="students/add" element={<AddStudent />} />
  <Route path="records" element={<AdmissionRecords />} />
</Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;