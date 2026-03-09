// Replace this mock data with your real API call
const approvedCaretakers = [
  {
    id: "CT001",
    name: "Anjali Mehta",
    email: "anjali@email.com",
    phone: "+91 98765 43210",
    specialization: "Post-Surgery Care",
    experience: "5 years",
    location: "Panaji, Goa",
    approvedDate: "Mar 5, 2026",
    rating: 4.8,
    completedJobs: 34,
  },
  {
    id: "CT002",
    name: "Ramesh Naik",
    email: "ramesh@email.com",
    phone: "+91 91234 56789",
    specialization: "Elderly Care",
    experience: "8 years",
    location: "Margao, Goa",
    approvedDate: "Feb 28, 2026",
    rating: 4.6,
    completedJobs: 52,
  },
  {
    id: "CT003",
    name: "Sonia Fernandes",
    email: "sonia@email.com",
    phone: "+91 87654 32109",
    specialization: "Night Monitoring",
    experience: "3 years",
    location: "Vasco, Goa",
    approvedDate: "Mar 1, 2026",
    rating: 4.9,
    completedJobs: 21,
  },
];

const CaregiverApprovalsPage = () => (
  <div className="p-8">
    <h1 className="text-2xl font-bold text-gray-900">Caregiver Approvals</h1>
    <p className="text-gray-400 text-sm mt-1">All approved caretakers and their details</p>

    <div className="mt-6 flex flex-col gap-4">
      {approvedCaretakers.map((ct) => (
        <div
          key={ct.id}
          className="bg-white rounded-2xl shadow-sm overflow-hidden"
          style={{ border: "1px solid #f0f0f0" }}
        >
          <div className="flex items-start gap-5 p-6">
            {/* Avatar */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #2A9D8F, #21867A)" }}
            >
              {ct.name[0]}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-base font-bold text-gray-900">{ct.name}</h3>
                <span
                  className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ background: "#E9F7F5", color: "#2A9D8F" }}
                >
                  ✓ Approved
                </span>
                <span className="text-xs text-gray-400">{ct.id}</span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                {ct.specialization} · {ct.experience}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1.5">
                {[
                  ["📧", ct.email],
                  ["📍", ct.location],
                  ["📞", ct.phone],
                  ["📅", `Approved ${ct.approvedDate}`],
                ].map(([icon, val]) => (
                  <div key={val} className="flex items-center gap-2">
                    <span className="text-sm">{icon}</span>
                    <span className="text-xs text-gray-500">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <div className="flex items-center gap-1">
                <span className="text-yellow-400 text-sm">★</span>
                <span className="text-sm font-bold text-gray-800">{ct.rating}</span>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">{ct.completedJobs}</p>
                <p className="text-xs text-gray-400">Jobs Done</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default CaregiverApprovalsPage;
