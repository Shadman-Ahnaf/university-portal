import { BrowserRouter, Route, Routes } from "react-router-dom";

import FinanceLayout from "../../../../../frontend/src/components/finance/FinanceLayout";

import FinanceDashboard from "../../../../../frontend/src/pages/finance/Dashboard";
import FeeStructure from "../../../../../frontend/src/pages/finance/FeeStructure";

export default function FinancePortal() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/finance" element={<FinanceLayout />}>
                    <Route index element={<FinanceDashboard />} />
                    <Route path="fee-structure" element={<FeeStructure />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}