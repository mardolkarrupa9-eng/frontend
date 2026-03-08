// src/pages/CaretakersPage.tsx
// Step 1 — Browse caretakers and select one to book

import { useNavigate } from "react-router-dom";

const caretakers = [
    { id: 1, name: "Priya Sharma", location: "Bandra West, Mumbai", bio: "5 years of experience in elderly care and post-surgery recovery. Certified in first aid and patient assistance.", rating: 4.9, reviews: 124, available: true, tags: ["Elderly Care", "Post-Surgery", "First Aid"], img: "/caretakers/priya.jpg" },
    { id: 2, name: "Rahul Verma", location: "Andheri East, Mumbai", bio: "Specializes in physiotherapy assistance and mobility support. Worked with leading hospitals across Mumbai.", rating: 4.8, reviews: 98, available: true, tags: ["Physiotherapy", "Mobility Support", "Hospital Trained"], img: "/caretakers/rahul.jpg" },
    { id: 3, name: "Sunita Nair", location: "Powai, Mumbai", bio: "Compassionate caregiver with expertise in dementia and Alzheimer's care. Fluent in Hindi, Marathi and English.", rating: 4.7, reviews: 76, available: true, tags: ["Dementia Care", "Alzheimer's", "Multilingual"], img: "/caretakers/sunita.jpg" },
    { id: 4, name: "Arjun Mehta", location: "Juhu, Mumbai", bio: "Pediatric care specialist with nursing background. 3 years experience with newborns and young children.", rating: 4.9, reviews: 143, available: false, tags: ["Pediatric Care", "Newborns", "Nursing"], img: "/caretakers/arjun.jpg" },
    { id: 5, name: "Deepa Iyer", location: "Malad West, Mumbai", bio: "Night-shift specialist for patients requiring round-the-clock monitoring. Trained in vital sign tracking.", rating: 4.6, reviews: 61, available: true, tags: ["Night Care", "Vital Monitoring", "24/7"], img: "/caretakers/deepa.jpg" },
    { id: 6, name: "Vikram Singh", location: "Thane West, Mumbai", bio: "Certified home nurse with 7 years experience. Skilled in medication management and wound care.", rating: 5.0, reviews: 89, available: true, tags: ["Home Nursing", "Medication Mgmt", "Wound Care"], img: "/caretakers/vikram.jpg" },
];

const CaretakersPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen" style={{ background: "#f8fafb" }}>
            <div className="bg-white px-8 py-6" style={{ borderBottom: "1px solid #e8f5f4" }}>
                <p className="text-xs font-medium mb-1 text-gray-400">
                    Home &nbsp;/&nbsp; <span style={{ color: "#2A9D8F" }}>Book a Service</span>
                </p>
                <h1 className="text-2xl font-bold text-gray-900">Choose a Caretaker</h1>
                <p className="text-sm text-gray-400 mt-1">All caretakers are verified and background checked</p>
            </div>

            <div className="px-8 py-8 grid grid-cols-3 gap-6 max-w-6xl">
                {caretakers.map((c) => (
                    <div key={c.id}
                        className="bg-white rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                        style={{ border: "1px solid #e8f5f4", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                        <div className="relative h-44 bg-gray-100">
                            <img src={c.img} alt={c.name} className="w-full h-full object-cover"
                                onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=2A9D8F&color=fff&size=200&font-size=0.33&bold=false`; }}
                            />
                            <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${c.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                                {c.available ? "● Available" : "● Unavailable"}
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex items-start justify-between mb-1">
                                <h3 className="font-bold text-gray-900 text-base">{c.name}</h3>
                                <div className="flex items-center gap-1 flex-shrink-0">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                    <span className="text-xs font-semibold text-gray-700">{c.rating}</span>
                                    <span className="text-xs text-gray-400">({c.reviews})</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 mb-3">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span className="text-xs text-gray-400">{c.location}</span>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed mb-3">{c.bio}</p>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {c.tags.map((tag) => (
                                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: "#E9F7F5", color: "#2A9D8F" }}>{tag}</span>
                                ))}
                            </div>
                            <button
                                onClick={() => {
                                    if (!c.available) return;
                                    sessionStorage.setItem("selectedCaretaker", JSON.stringify(c));
                                    navigate("/booking");
                                }}
                                disabled={!c.available}
                                style={c.available ? { background: "#2A9D8F" } : { background: "#e5e7eb" }}
                                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${c.available ? "text-white hover:opacity-90" : "text-gray-400 cursor-not-allowed"}`}>
                                {c.available ? "Book Now →" : "Not Available"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CaretakersPage;
