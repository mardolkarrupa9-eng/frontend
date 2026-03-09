import { useNavigate } from "react-router-dom";

const CaretakerHomePage = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Caretaker";
  // In a real app, check if profile is submitted via API
  const profileSubmitted = !!localStorage.getItem("caretakerProfileSubmitted");

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#f9fafb" }}>
      {/* Header */}
      <div
        className="px-8 py-6"
        style={{ borderBottom: "1px solid #e8f5f4", background: "#fff" }}
      >
        <h1 className="text-xl font-bold text-gray-900">
          Welcome, {userName} 👋
        </h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Caretaker Dashboard · CareConnect
        </p>
      </div>

      <div className="flex-1 px-8 py-8 flex flex-col gap-6">

        {/* Profile completion banner */}
        {!profileSubmitted && (
          <div
            className="rounded-2xl p-5 flex items-center justify-between gap-4"
            style={{ background: "#fffbeb", border: "1.5px solid #fde68a" }}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="text-sm font-semibold text-amber-800">
                  Profile not yet submitted
                </p>
                <p className="text-xs text-amber-600 mt-0.5">
                  Complete your profile so admin can review and approve you.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/caretaker/profile-form")}
              className="px-5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all whitespace-nowrap"
              style={{ background: "#f59e0b", color: "#fff" }}
            >
              Complete Profile
            </button>
          </div>
        )}

        {profileSubmitted && (
          <div
            className="rounded-2xl p-5 flex items-center gap-3"
            style={{ background: "#f0fdf4", border: "1.5px solid #bbf7d0" }}
          >
            <span className="text-2xl">✅</span>
            <div>
              <p className="text-sm font-semibold text-green-800">
                Profile submitted — awaiting admin approval
              </p>
              <p className="text-xs text-green-600 mt-0.5">
                You'll be notified once your profile is reviewed.
              </p>
            </div>
          </div>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Approved Services", value: "0", icon: "✅", color: "#E9F7F5", accent: "#2A9D8F" },
            { label: "Completed Jobs", value: "0", icon: "🧑‍🔧", color: "#EEF2FF", accent: "#6366f1" },
            { label: "Total Earnings", value: "₹0", icon: "💰", color: "#FFF7ED", accent: "#f97316" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{ background: stat.color, border: "1.5px solid rgba(0,0,0,0.05)" }}
            >
              <span className="text-2xl">{stat.icon}</span>
              <p className="text-2xl font-bold" style={{ color: stat.accent }}>
                {stat.value}
              </p>
              <p className="text-xs font-medium text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Add / edit profile card */}
        <div className="grid grid-cols-2 gap-4">
          <div
            className="rounded-2xl p-6 flex flex-col gap-3 cursor-pointer hover:-translate-y-0.5 transition-all duration-150"
            style={{
              background: "#fff",
              border: "1.5px solid #e8f5f4",
              boxShadow: "0 2px 12px rgba(42,157,143,0.07)",
            }}
            onClick={() => navigate("/caretaker/profile-form")}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ background: "#E9F7F5" }}
            >
              📝
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">
                {profileSubmitted ? "Edit My Profile" : "Add My Profile"}
              </p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                Fill in your details, qualifications, and upload documents to get approved.
              </p>
            </div>
            <button
              className="mt-1 self-start px-4 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{ background: "#2A9D8F", color: "#fff" }}
            >
              {profileSubmitted ? "Edit Profile →" : "Get Started →"}
            </button>
          </div>

          <div
            className="rounded-2xl p-6 flex flex-col gap-3"
            style={{
              background: "#fff",
              border: "1.5px solid #e8f5f4",
              boxShadow: "0 2px 12px rgba(42,157,143,0.07)",
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ background: "#EEF2FF" }}
            >
              📋
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">How it works</p>
              <ul className="text-xs text-gray-400 mt-2 flex flex-col gap-1.5 leading-relaxed">
                <li>1. Fill in your caretaker profile</li>
                <li>2. Admin reviews and approves you</li>
                <li>3. Care seekers can book your services</li>
                <li>4. Complete jobs and earn money</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaretakerHomePage;
