import DashboardLayout from "../../layouts/DashboardLayout";
import adminMenu from "../../constants/adminMenu";

function AdminDashboard() {
  return (
    <DashboardLayout menuItems={adminMenu}>
      <h2>Admin Dashboard</h2>
    </DashboardLayout>
  );
}

export default AdminDashboard;