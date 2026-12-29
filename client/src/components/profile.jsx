import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "R";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const menuItems = [
  {
    title: "My Rentals",
    description: "View rented books and due dates",
    path: "/my-rentals",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    title: "Your Profile",
    description: "Manage your personal information",
    path: "/profile-details",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "Favorites",
    description: "Explore your saved books",
    path: "/favorites",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
];

function Profile({ isOpen, onClose }) {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleLogout = () => {
    // Temporary: connect this to your backend logout API.
    setUser(null);
    onClose();
    navigate("/login");
  };

  return (
    <>
      {/* Background overlay with smooth fade */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 bg-[#1f1712]/40 backdrop-blur-[2px] z-40
        transition-opacity duration-300
        ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Right sidebar */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Account menu"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 h-full w-80 sm:w-[340px] max-w-[88vw]
        bg-[#faf7f0] border-l border-[#e7d7b4] z-50 shadow-2xl
        flex flex-col font-sans
        transition-transform duration-300 ease-out
        ${isOpen ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#ece3d1]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#2f241d]">
              My Account
            </h2>
            <p className="text-xs text-[#806b5b] mt-0.5">
              Manage your Readora library
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="w-9 h-9 rounded-full flex items-center justify-center
            text-[#65452f] hover:bg-[#e7d7b4]/60 hover:text-[#2f241d]
            transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-6">
          {/* User card */}
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#efe5cf] border border-[#e3d3b1] mb-7">
            <div className="w-12 h-12 shrink-0 rounded-full bg-[#2f241d] text-[#faf7f0] flex items-center justify-center text-sm font-semibold tracking-wide shadow-sm">
              {getInitials(user?.name)}
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[#2f241d] capitalize truncate leading-tight">
                {user?.name || "Reader"}
              </p>
              {user?.email && (
                <p className="text-xs text-[#65452f] truncate mt-1">
                  {user.email}
                </p>
              )}
              <span className="inline-block mt-1.5 text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#faf7f0]/80 text-[#65452f]">
                Reader
              </span>
            </div>
          </div>

          {/* Menu section */}
          <p className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-widest text-[#9a8675]">
            Library
          </p>

          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={onClose}
                  className={`group flex items-center gap-3.5 p-3 rounded-xl border transition-all
                  ${
                    isActive
                      ? "bg-[#efe5cf] border-[#d9c49a] text-[#2f241d]"
                      : "bg-transparent border-transparent text-[#2f241d] hover:bg-[#f2ebdc] hover:border-[#e7d7b4]"
                  }`}
                >
                  <div
                    className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors
                    ${
                      isActive
                        ? "bg-[#2f241d] text-[#faf7f0]"
                        : "bg-[#efe8da] text-[#65452f] group-hover:bg-[#e7d7b4] group-hover:text-[#2f241d]"
                    }`}
                  >
                    {item.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#2f241d] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#806b5b] mt-0.5 truncate">
                      {item.description}
                    </p>
                  </div>

                  <svg
                    className="w-4 h-4 shrink-0 text-[#9a6848] transition-transform duration-200 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sticky footer */}
        <div className="px-5 py-4 border-t border-[#ece3d1] bg-[#f5efe2]/70">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full group flex items-center gap-3.5 p-3 rounded-xl
            text-[#9f2c2c] hover:bg-[#fbeaea] border border-transparent hover:border-[#f0d0d0]
            transition-all text-left cursor-pointer"
          >
            <div className="w-10 h-10 shrink-0 rounded-xl bg-[#f5e3e3] text-[#9f2c2c] flex items-center justify-center group-hover:bg-[#f2d4d4] transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" x2="9" y1="12" y2="12" />
              </svg>
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold leading-snug">Logout</p>
              <p className="text-xs text-[#806b5b] mt-0.5">
                Sign out of your account
              </p>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Profile;