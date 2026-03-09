import { Outlet } from "react-router-dom";
import CaretakerSidebar from "../components/CaretakerSidebar";

const CaretakerLayout = () => (
  <div className="flex h-screen overflow-hidden" style={{ background: "#f9fafb" }}>
    <CaretakerSidebar />
    <main className="flex-1 overflow-y-auto h-screen">
      <Outlet />
    </main>
  </div>
);

export default CaretakerLayout;
