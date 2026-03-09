// src/pages/BookingsPage.tsx
import { useNavigate } from "react-router-dom";
import { bookingsStore, type BookingStatus } from "../store/bookingsStore";

const STATUS_CONFIG: Record<BookingStatus, { label:string; color:string; bg:string; progress:number; step:number }> = {
  confirmed:  { label:"📋 Confirmed",   color:"#1d4ed8", bg:"#dbeafe", progress:20,  step:0 },
  arriving:   { label:"🚗 Arriving",    color:"#d97706", bg:"#fef3c7", progress:50,  step:1 },
  inprogress: { label:"⚡ In Progress", color:"#16a34a", bg:"#dcfce7", progress:75,  step:2 },
  completed:  { label:"✅ Completed",   color:"#6b7280", bg:"#f3f4f6", progress:100, step:3 },
};

const STEPS = ["Confirmed", "En route", "In progress", "Done"];

const BookingsPage = () => {
  const navigate = useNavigate();
  const bookings = bookingsStore.getAll();

  if (bookings.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ background:"#f9fafb" }}>
      <div className="text-5xl mb-4">📋</div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">No bookings yet</h2>
      <p className="text-sm text-gray-400 mb-6">Book a caretaker to get started</p>
      <button onClick={() => navigate("/services/book")}
        style={{ background:"#2A9D8F" }}
        className="px-8 py-3 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-all">
        Book a Service
      </button>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background:"#f9fafb" }}>
      <div className="bg-white px-8 py-6" style={{ borderBottom:"1px solid #e8f5f4" }}>
        <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
        <p className="text-sm text-gray-400 mt-1">Track and manage all your appointments</p>
      </div>

      <div className="px-8 py-6 max-w-3xl flex flex-col gap-4">
        {bookings.map(b => {
          const cfg    = STATUS_CONFIG[b.status];
          const durStr = b.duration===1?"1 day":`${b.duration} days`;

          return (
            <div key={b.id} className="bg-white rounded-2xl p-5" style={{ border:"1px solid #e8f5f4" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background:"#2A9D8F" }}>
                    {b.caretakerInit}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{b.caretakerName}</p>
                    <p className="text-xs text-gray-400">{b.date} · {b.time} · {durStr}</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background:cfg.bg, color:cfg.color }}>
                  {cfg.label}
                </span>
              </div>

              {/* Progress tracker */}
              <div className="relative flex items-center mb-2">
                {STEPS.map((step,i) => (
                  <div key={step} className="flex items-center flex-1">
                    <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background: i<=cfg.step?"#2A9D8F":"#e5e7eb",
                          color: i<=cfg.step?"#fff":"#9ca3af",
                          boxShadow: i===cfg.step?"0 0 0 3px rgba(42,157,143,0.2)":"none",
                        }}>
                        {i<cfg.step?"✓":i+1}
                      </div>
                      <span className="text-xs font-semibold whitespace-nowrap"
                        style={{ color: i<=cfg.step?"#2A9D8F":"#9ca3af" }}>
                        {step}
                      </span>
                    </div>
                    {i<3 && (
                      <div className="flex-1 h-0.5 mx-1 mb-4"
                        style={{ background: i<cfg.step?"#2A9D8F":"#e5e7eb" }}/>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-3 pt-3 flex-wrap" style={{ borderTop:"1px solid #f3f4f6" }}>
                <span className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{ background:"#E9F7F5", color:"#21867A" }}>{b.service}</span>
                <span className="text-xs px-3 py-1 rounded-full font-medium bg-gray-100 text-gray-600">{b.total}</span>
                <span className="text-xs px-3 py-1 rounded-full font-medium bg-gray-100 text-gray-600">{durStr}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BookingsPage;