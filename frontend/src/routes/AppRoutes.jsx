import AdminDashboard from "../pages/admin/AdminDashboard";
import UserList from "../pages/admin/UserList";
import StoreList from "../pages/admin/StoreList";

<Route
  path="/admin/dashboard"
  element={
    <PrivateRoute role="admin">
      <AdminDashboard />
    </PrivateRoute>
  }
/>
<Route
  path="/admin/users"
  element={
    <PrivateRoute role="admin">
      <UserList />
    </PrivateRoute>
  }
/>
<Route
  path="/admin/stores"
  element={
    <PrivateRoute role="admin">
      <StoreList />
    </PrivateRoute>
  }
/>
