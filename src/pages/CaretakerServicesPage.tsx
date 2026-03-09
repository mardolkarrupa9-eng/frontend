// CaretakerServicesPage.tsx
// Shows approved/active bookings assigned to this caretaker

const mockServices = [
  // Empty for now — will be populated from API once admin approves
];

const CaretakerServicesPage = () => {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#f9fafb" }}>
      {/* Header */}
      <div
        className="px-8 py-6"
        style={{ borderBottom: "1px solid #e8f5f4", background: "#fff" }}
      >
        <h1 className="text-xl font-bold text-gray-900">Approved Services</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Active bookings assigned to you
        </p>
      </div>

      <div className="flex-1 px-8 py-8">
        {mockServices.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
              style={{ background: "#E9F7F5" }}
            >
              📋
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-700">
                No approved services yet
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Once care seekers book you, approved services will appear here.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {mockServices.map((s: any) => (
              <div
                key={s.id}
                className="rounded-2xl p-5 flex flex-col gap-3"
                style={{
                  background: "#fff",
                  border: "1.5px solid #e8f5f4",
                  boxShadow: "0 2px 12px rgba(42,157,143,0.06)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: "#E9F7F5", color: "#2A9D8F" }}
                  >
                    {s.status}
                  </span>
                  <span className="text-xs text-gray-400">{s.date}</span>
                </div>
                <p className="text-sm font-semibold text-gray-800">{s.serviceType}</p>
                <p className="text-xs text-gray-500">{s.seekerName}</p>
                <p className="text-xs text-gray-400">{s.address}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CaretakerServicesPage;
