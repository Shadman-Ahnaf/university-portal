
import { BrowserRouter, Navigate, Route, Routes, Outlet } from "react-router-dom";

import Login from "./pages/auth/Login";

// Student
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

// Course Registration
import CourseRegistrationCompletedCourses from "./pages/course-registration/CompletedCourses";
import FacultyLists from "./pages/course-registration/FacultyLists";
import CourseSchedule from "./pages/course-registration/CourseSchedule";
import CourseEnrollment from "./pages/course-registration/CourseEnrollment";
import EnrolledCourses from "./pages/course-registration/EnrolledCourses";

// Payment
import PaymentHome from "./pages/payment/PaymentHome";
import Transactions from "./pages/payment/Transactions";
import OtherFeeTransactions from "./pages/payment/OtherFeeTransactions";

// Super Admin
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import UserManagement from "./pages/admin/UserManagement";
import Students from "./pages/admin/Students/Students";
import AddStudent from "./pages/admin/Students/AddStudent";
import Results from "./pages/admin/Results/Results";
import Faculty from "./pages/admin/Faculty";
import AddFaculty from "./pages/admin/AddFaculty";
import Departments from "./pages/admin/Departments";
import AddDepartment from "./pages/admin/AddDepartment";
import Courses from "./pages/admin/Courses/Courses";
import AddCourse from "./pages/admin/Courses/AddCourse";

// Department Admin
import DepartmentAdminLayout from "./components/department-admin/DepartmentAdminLayout";
import DepartmentAdminDashboard from "./pages/department-admin/Dashboard";
import DepartmentStudents from "./pages/department-admin/Students";
import DepartmentFaculty from "./pages/department-admin/Faculty";
import DepartmentCourses from "./pages/department-admin/Courses";
import CourseOfferings from "./pages/department-admin/CourseOfferings";
import CourseAssignments from "./pages/department-admin/CourseAssignments";
import AcademicOverview from "./pages/department-admin/AcademicOverview";

// Admission
import AdmissionLayout from "./layouts/AdmissionLayout";
import AdmissionDashboard from "./pages/admission/Dashboard";
import AdmissionRecords from "./pages/admission/AdmissionRecords";
import StudentDetails from "./pages/admission/StudentDetails";

// Finance
import FinanceLayout from "./components/finance/FinanceLayout";
import FinanceDashboard from "./pages/finance/Dashboard";
import FeeStructure from "./pages/finance/FeeStructure";

// Faculty
import FacultyLayout from "./components/faculty/FacultyLayout";
import FacultyDashboard from "./pages/faculty/Dashboard";
import FacultyCourses from "./pages/faculty/Courses";
import FacultyStudents from "./pages/faculty/Students";
import FacultyResults from "./pages/faculty/Results";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}
        <Route path="/" element={<Login role="student" />} />
        <Route path="/admin-login" element={<Login role="admin" />} />

        {/* Student Portal */}
        <Route
          path="/student"
          element={
            <StudentLayout>
              <Outlet />
            </StudentLayout>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route
            path="particular-information"
            element={<ParticularInformation />}
          />
          <Route path="results" element={<SemesterResults />} />

          <Route path="cis" element={<SemesterResults />} />
          <Route path="cis/:courseCode/:section" element={<CISForm />} />

          <Route path="class-routine" element={<ClassRoutine />} />
          <Route path="exam-routine" element={<ExamRoutine />} />
          <Route path="bus-schedule" element={<BusSchedule />} />
          <Route
            path="completed-courses"
            element={<CompletedCourses />}
          />

          {/* Course Registration */}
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

          {/* Payment */}
          <Route path="payment">
            <Route index element={<PaymentHome />} />
            <Route path="transactions" element={<Transactions />} />
            <Route
              path="other-fee-transactions"
              element={<OtherFeeTransactions />}
            />
          </Route>

          {/* Other Student Modules */}
          <Route path=":module" element={<StudentModule />} />
        </Route>

        {/* Super Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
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

        {/* Admission Officer */}
        <Route path="/admission" element={<AdmissionLayout />}>
          <Route index element={<AdmissionDashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="students/add" element={<AddStudent />} />
          <Route path="students/:studentId" element={<StudentDetails />} />
          <Route path="records" element={<AdmissionRecords />} />
        </Route>

        {/* Department Admin */}
        <Route
          path="/department-admin"
          element={<DepartmentAdminLayout />}
        >
          <Route index element={<DepartmentAdminDashboard />} />
          <Route path="students" element={<DepartmentStudents />} />
          <Route path="faculty" element={<DepartmentFaculty />} />
          <Route path="courses" element={<DepartmentCourses />} />
          <Route path="course-offerings" element={<CourseOfferings />} />
          <Route
            path="course-assignments"
            element={<CourseAssignments />}
          />
          <Route
            path="academic-overview"
            element={<AcademicOverview />}
          />
        </Route>

        {/* Finance Officer */}
        <Route path="/finance" element={<FinanceLayout />}>
          <Route index element={<FinanceDashboard />} />
          <Route path="fee-structure" element={<FeeStructure />} />
        </Route>

        {/* Instructor / Faculty */}
        <Route path="/faculty" element={<FacultyLayout />}>
          <Route index element={<FacultyDashboard />} />
          <Route path="courses" element={<FacultyCourses />} />
          <Route path="students" element={<FacultyStudents />} />
          <Route path="results" element={<FacultyResults />} />
        </Route>

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
