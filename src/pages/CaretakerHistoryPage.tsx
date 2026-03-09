// CaretakerHistoryPage.tsx
// Shows completed jobs history

const mockHistory = [
  // Static demo data — replace with API
  {
    id: 1,
    serviceType: "Elder Care",
    seekerName: "Ramesh Gupta",
    date: "12 Feb 2025",
    duration: "3 hrs",
    amount: "₹900",
    rating: 5,
  },
  {
    id: 2,
    serviceType: "Physiotherapy",
    seekerName: "Meena Sharma",
    date: "5 Feb 2025",
    duration: "1.5 hrs",
    amount: "₹600",
    rating: 4,
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <span key={i} className="text-xs" style={{ color: i <= count ? "#f59e0b" : "#d1d5db" }}>
        ★
      </span>
    ))}
  </div>
);

const CaretakerHistoryPage = () => {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#f9fafb" }}>
      <div
        className="px-8 py-6"
        style={{ borderBottom: "1px solid #e8f5f4", background: "#fff" }}
      >
        <h1 className="text-xl font-bold text-gray-900">History</h1>
        <p className="text-sm text-gray-400 mt-0.5">Your completed jobs</p>
      </div>

      <div className="flex-1 px-8 py-8">
        {mockHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
              style={{ background: "#EEF2FF" }}
            >
              🕐
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-700">No history yet</p>
              <p className="text-xs text-gray-400 mt-1">
                Completed jobs will appear here.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {mockHistory.map((job) => (
              <div
                key={job.id}
                className="rounded-2xl p-5 flex items-center justify-between"
                style={{
                  background: "#fff",
                  border: "1.5px solid #e8f5f4",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-bold text-gray-800">{job.serviceType}</p>
                  <p className="text-xs text-gray-500">{job.seekerName}</p>
                  <p className="text-xs text-gray-400">
                    {job.date} · {job.duration}
                  </p>
                  <Stars count={job.rating} />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: "#f0fdf4", color: "#16a34a" }}
                  >
                    Completed
                  </span>
                  <span className="text-base font-bold" style={{ color: "#2A9D8F" }}>
                    {job.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CaretakerHistoryPage;
