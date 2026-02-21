import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";


const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <line x1="12" y1="2" x2="12" y2="6"/>
    <line x1="12" y1="18" x2="12" y2="22"/>
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
    <line x1="2" y1="12" x2="6" y2="12"/>
    <line x1="18" y1="12" x2="22" y2="12"/>
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const MonitorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

export default function Navbar({ isDark, theme, setTheme }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();


  useEffect(() => {

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (value) => {
    setTheme(value);
    setDropdownOpen(false);
  };

  const options = [
    { label: "Light", value: "light", icon: <SunIcon /> },
    { label: "Dark", value: "dark", icon: <MoonIcon /> },
    { label: "System", value: "system", icon: <MonitorIcon /> },
  ];

  return (
    <nav style={{
      background: isDark ? "#111111" : "#f9f9f9",
      borderBottom: `1px solid ${isDark ? "#222" : "#e5e5e5"}`,
      padding: "0 24px",
      height: "56px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      fontFamily: "'DM Sans', sans-serif",
    }}>

      {/* Theme toggle - left */}
      <div ref={dropdownRef} style={{ position: "relative" }}>
        <button
          onClick={() => setDropdownOpen((p) => !p)}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            border: `1px solid ${isDark ? "#2e2e2e" : "#e0e0e0"}`,
            background: isDark ? "#1a1a1a" : "#fff",
            color: isDark ? "#ccc" : "#333",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "border-color 0.15s, background 0.15s",
            boxShadow: isDark ? "none" : "0 1px 3px rgba(0,0,0,0.06)",
          }}
          aria-label="Toggle theme"
        >
          {isDark ? <MoonIcon /> : <SunIcon />}
        </button>

        {dropdownOpen && (
          <div style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: "0",
            background: isDark ? "#1a1a1a" : "#fff",
            border: `1px solid ${isDark ? "#2e2e2e" : "#e5e5e5"}`,
            borderRadius: "10px",
            padding: "6px",
            minWidth: "120px",
            boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.6)" : "0 8px 24px rgba(0,0,0,0.1)",
            zIndex: 50,
            animation: "fadeIn 0.12s ease",
          }}>
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');
              @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
            {options.map(({ label, value, icon }) => (
              <button
                key={value}
                onClick={() => handleSelect(value)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "6px",
                  border: "none",
                  background: theme === value ? (isDark ? "#2a2a2a" : "#f0f0f0") : "transparent",
                  color: isDark ? "#ddd" : "#333",
                  fontSize: "13px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: theme === value ? 500 : 400,
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "background 0.1s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? "#252525" : "#f5f5f5")}
                onMouseLeave={(e) => (e.currentTarget.style.background = theme === value ? (isDark ? "#2a2a2a" : "#f0f0f0") : "transparent")}
              >
                <span style={{ opacity: 0.7 }}>{icon}</span>
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Logo - right */}
     <span
      onClick={() => navigate('/')}
      style={{
        fontSize: '15px',
        fontWeight: 700,
        color: isDark ? '#fff' : '#111',
        fontFamily: "'DM Sans', sans-serif",
        letterSpacing: '-0.3px',
        cursor: 'pointer',
      }}
    >
      Quiz.v
    </span>

    </nav>
  );
}