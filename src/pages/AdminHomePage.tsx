import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Total Caretakers", value: 3, color: "#2A9D8F", bg: "#E9F7F5", icon: "🧑‍⚕️", sub: "Active & approved" },
  { label: "Pending Applications", value: 3, color: "#E67E22", bg: "#FEF3E2", icon: "📋", sub: "Awaiting review" },
  { label: "Care Requests Today", value: 8, color: "#8E44AD", bg: "#F3E8FF", icon: "📅", sub: "Total bookings today" },
];

const recentApproved = [
  { id: "CT001", name: "Anjali Mehta", specialization: "Post-Surgery Care" },
  { id: "CT002", name: "Ramesh Naik", specialization: "Elderly Care" },
  { id: "CT003", name: "Sonia Fernandes", specialization: "Night Monitoring" },
];

const recentPending = [
  { id: "APP001", name: "Deepak Rao", specialization: "Physiotherapy Assistance" },
  { id: "APP002", name: "Fatima Sheikh", specialization: "Child & Infant Care" },
  { id: "APP003", name: "Thomas Coelho", specialization: "Dementia & Alzheimer Care" },
];

const AdminHomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
      <p className="text-gray-400 text-sm mt-1">Welcome back! Here's an overview of CareConnect.</p>

      {/* Stat Cards */}
      <div className="grid grid-cols-3 gap-5 mt-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-6 shadow-sm"
            style={{ border: "1px solid #f0f0f0" }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{stat.icon}</span>
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: stat.bg, color: stat.color }}
              >
                {stat.sub}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick View */}
      <div className="mt-8 grid grid-cols-2 gap-5">
        {/* Pending */}
        <div
          className="bg-white rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          style={{ border: "1px solid #f0f0f0" }}
          onClick={() => navigate("/admin/requests")}
        >
          <h3 className="text-sm font-bold text-gray-800 mb-4">Pending Applications</h3>
          <div className="flex flex-col gap-3">
            {recentPending.map((app) => (
              <div key={app.id} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ background: "#2A9D8F" }}
                >
                  {app.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{app.name}</p>
                  <p className="text-xs text-gray-400 truncate">{app.specialization}</p>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ background: "#FEF3E2", color: "#E67E22" }}
                >
                  Pending
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Approved */}
        <div
          className="bg-white rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          style={{ border: "1px solid #f0f0f0" }}
          onClick={() => navigate("/admin/approvals")}
        >
          <h3 className="text-sm font-bold text-gray-800 mb-4">Approved Caretakers</h3>
          <div className="flex flex-col gap-3">
            {recentApproved.map((ct) => (
              <div key={ct.id} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ background: "#2A9D8F" }}
                >
                  {ct.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{ct.name}</p>
                  <p className="text-xs text-gray-400 truncate">{ct.specialization}</p>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ background: "#E9F7F5", color: "#2A9D8F" }}
                >
                  ✓ Active
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHomePage;
