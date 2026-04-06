import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerPolice } from "../services/api";

export default function PoliceRegisterPage() {
  const [form, setForm] = useState({
    policeId: "",
    password: "",
    role: "constable",
    station: "",
    mobileNo: "",
    email: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await registerPolice(form);
      alert("Registration successful!");
        navigate("/policelogin"); // ✅ correct
    } catch (err) {
      setError(err.message || "Registration failed.");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleRegister} style={styles.form}>
        <h2 style={styles.title}>Register New Officer</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="text"
          name="policeId"
          placeholder="Police ID"
          value={form.policeId}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="station"
          placeholder="Station (Optional)"
          value={form.station}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="mobileNo"
          placeholder="Mobile No (Optional)"
          value={form.mobileNo}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email (Optional)"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="constable">Constable</option>
          <option value="sub-inspector">Sub-Inspector</option>
          <option value="inspector">Inspector</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" style={styles.button}>Register</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  form: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "400px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#1e3a8a",
  },
  input: {
    marginBottom: "12px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },
  button: {
    backgroundColor: "#16a34a",
    color: "#fff",
    padding: "10px",
    borderRadius: "8px",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: "10px",
  },
};
