import { useState } from "react";

// Replace this mock data with your real API call
const initialApplications = [
  {
    id: "APP001",
    name: "Deepak Rao",
    email: "deepak.rao@email.com",
    phone: "+91 99887 76655",
    specialization: "Physiotherapy Assistance",
    experience: "4 years",
    location: "Panjim, Goa",
    appliedDate: "Mar 7, 2026",
    age: 29,
    gender: "Male",
    certifications: ["First Aid", "CPR Certified", "Nursing Assistant"],
    about:
      "Experienced care professional with a background in physiotherapy assistance. Helped 40+ patients recover from surgery and injuries. Fluent in Konkani, Hindi, and English.",
    status: "pending",
  },
  {
    id: "APP002",
    name: "Fatima Sheikh",
    email: "fatima.sheikh@email.com",
    phone: "+91 88776 65544",
    specialization: "Child & Infant Care",
    experience: "6 years",
    location: "Mapusa, Goa",
    appliedDate: "Mar 8, 2026",
    age: 31,
    gender: "Female",
    certifications: ["Pediatric First Aid", "Child Development", "Nutrition Basics"],
    about:
      "Dedicated caretaker specializing in infant and child care. Worked with 3 families as a live-in nanny. Holds a diploma in Child Development from Goa University.",
    status: "pending",
  },
  {
    id: "APP003",
    name: "Thomas Coelho",
    email: "thomas.c@email.com",
    phone: "+91 77665 54433",
    specialization: "Dementia & Alzheimer Care",
    experience: "7 years",
    location: "Calangute, Goa",
    appliedDate: "Mar 6, 2026",
    age: 38,
    gender: "Male",
    certifications: ["Dementia Care Specialist", "Palliative Care", "Mental Health First Aid"],
    about:
      "Compassionate care worker with extensive experience in dementia and Alzheimer's care. Trained at a leading memory care center in Pune. Patient, empathetic, and highly skilled.",
    status: "pending",
  },
];

// ─── Single Application Card ───────────────────────────────────────────────────
const ApplicationCard = ({
  app,
  onDecision,
}: {
  app: (typeof initialApplications)[0];
  onDecision: (id: string, decision: "approved" | "rejected") => void;
}) => {
  const [expanded, setExpanded] = useState(false);

  if (app.status === "approved") {
    return (
      <div
        className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4"
        style={{ border: "1.5px solid #bbf7d0" }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0"
          style={{ background: "#2A9D8F" }}
        >
          {app.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-gray-800">{app.name}</p>
          <p className="text-xs text-gray-400">{app.specialization}</p>
        </div>
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{ background: "#E9F7F5", color: "#2A9D8F" }}
        >
          ✓ Approved
        </span>
      </div>
    );
  }

  if (app.status === "rejected") {
    return (
      <div
        className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4"
        style={{ border: "1.5px solid #fecaca" }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0"
          style={{ background: "#C0392B" }}
        >
          {app.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-gray-800">{app.name}</p>
          <p className="text-xs text-gray-400">{app.specialization}</p>
        </div>
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{ background: "#FEE2E2", color: "#C0392B" }}
        >
          ✗ Rejected
        </span>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-2xl shadow-sm overflow-hidden"
      style={{ border: "1px solid #f0f0f0" }}
    >
      {/* Card Header */}
      <div className="p-5 flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #2A9D8F, #21867A)" }}
        >
          {app.name[0]}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-gray-900">{app.name}</h3>
            <span className="text-xs text-gray-400">{app.id}</span>
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "#FEF3E2", color: "#E67E22" }}
            >
              Pending Review
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-0.5">
            {app.specialization} · {app.experience} · {app.age} yrs, {app.gender}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
            <span className="text-xs text-gray-400">📍 {app.location}</span>
            <span className="text-xs text-gray-400">📅 Applied {app.appliedDate}</span>
            <span className="text-xs text-gray-400">📞 {app.phone}</span>
          </div>
        </div>

        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-xs font-medium px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
          style={{
            background: expanded ? "#E9F7F5" : "#f9fafb",
            color: expanded ? "#2A9D8F" : "#6b7280",
            border: "1px solid #e5e7eb",
          }}
        >
          {expanded ? "Hide Details" : "View Details"}
        </button>
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div style={{ borderTop: "1px solid #f0f0f0" }}>
          <div className="px-5 py-4 grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                About
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">{app.about}</p>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Certifications
              </p>
              <div className="flex flex-wrap gap-2">
                {app.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="text-xs px-2.5 py-1 rounded-lg font-medium"
                    style={{ background: "#E9F7F5", color: "#2A9D8F" }}
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Contact
              </p>
              <p className="text-xs text-gray-500">📧 {app.email}</p>
              <p className="text-xs text-gray-500 mt-1">📞 {app.phone}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-5 pb-5 flex gap-3">
            <button
              onClick={() => onDecision(app.id, "approved")}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all hover:opacity-90 active:scale-95"
              style={{ background: "#2A9D8F", color: "white" }}
            >
              ✓ Accept Application
            </button>
            <button
              onClick={() => onDecision(app.id, "rejected")}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all hover:opacity-90 active:scale-95"
              style={{ background: "#fff", color: "#C0392B", border: "1.5px solid #fecaca" }}
            >
              ✗ Reject Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────────
const CaretakerRequestsPage = () => {
  const [applications, setApplications] = useState(initialApplications);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");

  const handleDecision = (id: string, decision: "approved" | "rejected") => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: decision } : a))
    );
  };

  const counts = {
    all: applications.length,
    pending: applications.filter((a) => a.status === "pending").length,
    approved: applications.filter((a) => a.status === "approved").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  };

  const filtered =
    filter === "all" ? applications : applications.filter((a) => a.status === filter);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900">Caretaker Applications</h1>
      <p className="text-gray-400 text-sm mt-1">
        Review and approve or reject caretaker applications
      </p>

      {/* Filter Tabs */}
      <div className="flex gap-2 mt-6">
        {(["all", "pending", "approved", "rejected"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize"
            style={
              filter === f
                ? { background: "#2A9D8F", color: "white" }
                : { background: "white", color: "#6b7280", border: "1.5px solid #e5e7eb" }
            }
          >
            {f}{" "}
            <span className="ml-1 text-xs opacity-70">({counts[f]})</span>
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="mt-5 flex flex-col gap-4">
        {filtered.length === 0 ? (
          <div
            className="bg-white rounded-2xl p-10 text-center"
            style={{ border: "1px solid #f0f0f0" }}
          >
            <p className="text-4xl mb-3">📭</p>
            <p className="text-gray-500 text-sm">No applications in this category</p>
          </div>
        ) : (
          filtered.map((app) => (
            <ApplicationCard key={app.id} app={app} onDecision={handleDecision} />
          ))
        )}
      </div>
    </div>
  );
};

export default CaretakerRequestsPage;
