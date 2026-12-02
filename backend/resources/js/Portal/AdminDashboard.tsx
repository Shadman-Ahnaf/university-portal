import { BrowserRouter } from "react-router-dom";
import AdminLayout from "../../../../frontend/src/components/admin/AdminLayout";
import Dashboard from "../../../../frontend/src/pages/admin/Dashboard";

export default function AdminDashboard() {
    return (
        <BrowserRouter>
            <AdminLayout>
                <Dashboard />
            </AdminLayout>
        </BrowserRouter>
    );
}