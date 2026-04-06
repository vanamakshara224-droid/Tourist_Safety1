import React, { useState } from 'react';
import PanicButton from '../components/PanicButton';

export default function Home() {
  const [language, setLanguage] = useState("English");

  // Dummy alerts
  const alerts = [
    { id: 1, text: "⚠ High crowd reported near Charminar, Hyderabad", time: "5 mins ago" },
    { id: 2, text: "🚨 Pickpocketing alert in Connaught Place, Delhi", time: "20 mins ago" },
    { id: 3, text: "🌧 Heavy rainfall alert near Marine Drive, Mumbai", time: "1 hr ago" },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#fff",
      }}
    >
      {/* Main area */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            maxWidth: '900px',
            width: '100%',
            background: "rgba(255, 255, 255, 0.08)",
            padding: "40px",
            borderRadius: "18px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            backdropFilter: "blur(10px)",
            textAlign: "center",
          }}
        >
          {/* Title */}
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: '#ffffff',
              textShadow: "2px 2px 8px rgba(0,0,0,0.4)",
              marginBottom: "15px",
            }}
          >
            🛡 Tourist Safety App
          </h1>

          {/* Welcome text */}
          <p
            style={{
              marginTop: '10px',
              marginBottom: '30px',
              color: '#e0e7ff',
              fontSize: '1.2rem',
              lineHeight: "1.7",
            }}
          >
            Welcome! This platform helps tourists stay safe.  
            In case of an emergency, press the button below to share your live location with our support team instantly.
          </p>

          {/* Panic Button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: "30px" }}>
            <PanicButton />
          </div>

          {/* Language Switcher
          <div
            style={{
              marginBottom: "40px",
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <label style={{ fontWeight: "bold", fontSize: "1rem" }}>🌐 Language:</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                background: "#ffffff",
                color: "#111827",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              }}
            >
              <option>English</option>
              <option>हिंदी</option>
              <option>Español</option>
              <option>Français</option>
              <option>中文</option>
            </select>
          </div> */}

          {/* Recent Alerts */}
          <div
            style={{
              textAlign: "left",
              background: "rgba(0,0,0,0.4)",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
            }}
          >
            <h2
              style={{
                fontSize: "1.5rem",
                marginBottom: "15px",
                borderBottom: "2px solid rgba(255,255,255,0.3)",
                paddingBottom: "8px",
              }}
            >
              🔔 Recent Alerts
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {alerts.map((alert) => (
                <li
                  key={alert.id}
                  style={{
                    marginBottom: "12px",
                    padding: "12px 15px",
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                  }}
                >
                  <div style={{ fontSize: "1rem", fontWeight: "500" }}>{alert.text}</div>
                  <small style={{ color: "#cbd5e1" }}>{alert.time}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: 'center',
          fontSize: '0.9rem',
          color: '#cbd5e1',
          paddingBottom: '12px',
        }}
      >
        © {new Date().getFullYear()} Tourist Safety App | Stay Safe 🌍
      </footer>
    </div>
  );
}