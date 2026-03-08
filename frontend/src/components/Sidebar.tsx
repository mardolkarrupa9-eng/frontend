import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("home");
  const navigate = useNavigate();
  const location = useLocation();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleNav = (key: string) => {
    setActive(key);
    if (key === "home") {
      location.pathname !== "/" ? navigate("/") : scrollTo("hero");
    } else if (key === "about") {
      if (location.pathname !== "/") navigate("/");
      setTimeout(() => scrollTo("how-it-works"), 100);
    } else if (key === "contact") {
      if (location.pathname !== "/") navigate("/");
      setTimeout(() => scrollTo("footer"), 100);
    } else if (key === "bookings") {
      navigate("/bookings");
    }
  };

  const navItems = [
    { key: "home", img: "/icons/home.png", label: "Home" },
    { key: "about", img: "/icons/about.png", label: "About" },
    { key: "bookings", img: "/icons/previous.png", label: "My Bookings" },
    { key: "contact", img: "/icons/contact.png", label: "Contact" },
  ];

  return (
    <aside
      style={{ borderRight: "1px solid #e8f5f4" }}
      className={`h-screen bg-white flex flex-col transition-all duration-250 ease-in-out flex-shrink-0 ${collapsed ? "w-16" : "w-56"
        }`}
    >
      {/* ── Logo ── IMAGE SLOT 1 */}
      <div style={{ borderBottom: "1px solid #e8f5f4" }}
        className="h-16 flex items-center gap-3 px-4 overflow-hidden flex-shrink-0">
        <div style={{ background: "#ffffff", border: "1.5px solid #e8f5f4" }}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0">
          {<img src={logo} className="w-7 h-7 object-contain" />}
        </div>
        {!collapsed && (
          <span className="text-sm font-bold text-gray-900 whitespace-nowrap">CareConnect</span>
        )}
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 flex flex-col gap-0.5 p-2 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => (
          <button key={item.key} onClick={() => handleNav(item.key)}
            style={active === item.key ? { background: "#E9F7F5", color: "#2A9D8F" } : {}}
            className={`flex items-center gap-3 px-2.5 py-2.5 rounded-lg transition-colors
              whitespace-nowrap overflow-hidden w-full text-left ${active === item.key ? "" : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}>
            <img src={item.img} alt={item.label} className="w-5 h-5 object-contain flex-shrink-0" />
            {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* ── Login / Sign Up ── */}
      <div style={{ borderTop: "1px solid #e8f5f4" }}
        className="p-2 flex flex-col gap-1.5 flex-shrink-0">
        {!collapsed ? (
          <>
            <button onClick={() => navigate("/login")}
              style={{ background: "#2A9D8F" }}
              className="w-full py-2 rounded-lg text-white text-xs font-semibold tracking-wide hover:opacity-90 transition-all">
              Login
            </button>
            <button onClick={() => navigate("/login")}
              style={{ border: "1.5px solid #2A9D8F", color: "#2A9D8F" }}
              className="w-full py-2 rounded-lg text-xs font-semibold tracking-wide hover:bg-[#E9F7F5] transition-all bg-white">
              Sign Up
            </button>
          </>
        ) : (
          <button onClick={() => navigate("/login")}
            style={{ background: "#ffff" }}
            className="mx-auto w-7 h-7 rounded-lg flex items-center justify-center text-white text-sm hover:opacity-90 transition-all"
            title="Login / Sign Up">
            <img src="/icons/login.png" alt="login" className="w-6 h-6 object-contain" />
          </button>
        )}
      </div>

      {/* ── Collapse toggle ── */}
      <div style={{ borderTop: "1px solid #e8f5f4" }} className="p-2 flex-shrink-0 pb-4">
        <button onClick={() => setCollapsed((p) => !p)}
          className="flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-gray-400 hover:bg-gray-50 hover:text-gray-700 transition-colors w-full overflow-hidden whitespace-nowrap">
          <img src="/icons/arrow.png" alt="collapse" className={`w-7 h-7 object-contain flex-shrink-0 transition-transform duration-250 ${collapsed ? "rotate-180" : ""}`} />
          {!collapsed && <span className="text-sm font-medium">Close</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;