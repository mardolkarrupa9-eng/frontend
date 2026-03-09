import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

const AdminLayout = () => (
  <div className="flex h-screen overflow-hidden" style={{ background: "#f9fafb" }}>
    <AdminSidebar />
    <main className="flex-1 overflow-y-auto h-screen">
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;
