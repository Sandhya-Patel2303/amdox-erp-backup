import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import ProtectedRoute from "./components/ProtectedRoute";
import Inventory from "./pages/Inventory";
import Finance from "./pages/Finance";
import Reports from "./pages/Reports";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Profile from "./pages/Profile";
import Salary from "./pages/Salary";
import AdminLeave from "./pages/AdminLeave";
import AdminAttendance from "./pages/AdminAttendance";
import AdminPayroll from "./pages/AdminPayroll";
import AdminProfiles from "./pages/AdminProfiles";


function App() {

return(

<BrowserRouter>

<Routes>

<Route
path="/"
element={<Login/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/register"
element={<Register/>}
/>

{/* Admin routes */}

<Route
path="/dashboard"
element={
<ProtectedRoute
allowedRoles={["admin"]}
>
<Dashboard/>
</ProtectedRoute>
}
/>

<Route
path="/employees"
element={
<ProtectedRoute
allowedRoles={["admin"]}
>
<Employees/>
</ProtectedRoute>
}
/>

<Route
path="/inventory"
element={
<ProtectedRoute
allowedRoles={["admin"]}
>
<Inventory/>
</ProtectedRoute>
}
/>

<Route
path="/finance"
element={
<ProtectedRoute
allowedRoles={["admin"]}
>
<Finance/>
</ProtectedRoute>
}
/>

<Route
path="/reports"
element={
<ProtectedRoute
allowedRoles={["admin"]}
>
<Reports/>
</ProtectedRoute>
}
/>

<Route
  path="/admin-leave"
  element={
    <ProtectedRoute
      allowedRoles={["admin"]}
    >
      <AdminLeave />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin-attendance"
  element={
    <ProtectedRoute
      allowedRoles={["admin"]}
    >
      <AdminAttendance />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin-payroll"
  element={
    <ProtectedRoute
      allowedRoles={["admin"]}
    >
      <AdminPayroll />
    </ProtectedRoute>
  }
/>

{/* Employee routes */}

<Route
path="/employee-dashboard"
element={
<ProtectedRoute
allowedRoles={["employee"]}
>
<EmployeeDashboard/>
</ProtectedRoute>
}
/>

<Route
path="/attendance"
element={
<ProtectedRoute
allowedRoles={["employee"]}
>
<Attendance/>
</ProtectedRoute>
}
/>

<Route
path="/leave"
element={
<ProtectedRoute
allowedRoles={["employee"]}
>
<Leave/>
</ProtectedRoute>
}
/>

<Route
path="/profile"
element={
<ProtectedRoute
allowedRoles={["employee"]}
>
<Profile/>
</ProtectedRoute>
}
/>

<Route
path="/salary"
element={
<ProtectedRoute
allowedRoles={["employee"]}
>
<Salary/>
</ProtectedRoute>
}
/>

<Route
path="/admin-profiles"
element={
<ProtectedRoute
allowedRoles={["admin"]}
>
<AdminProfiles/>
</ProtectedRoute>
}
/>

</Routes>

</BrowserRouter>

)

}

export default App;