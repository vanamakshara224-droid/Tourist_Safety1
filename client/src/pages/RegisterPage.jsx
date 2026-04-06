import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerTourist } from "../services/api";
export default function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    aadhar: "",
    mobile: "",
    age: "",
    gender: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!form.username) newErrors.username = "Username is required";
    if (!form.password || form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (form.aadhar.length !== 12) newErrors.aadhar = "Enter a valid 12-digit Aadhaar number";
    if (!form.mobile || form.mobile.length !== 10) newErrors.mobile = "Enter a valid 10-digit mobile number";
    if (!form.age) newErrors.age = "Age is required";
    if (!form.gender) newErrors.gender = "Gender is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
  try {
    const payload = {
  username: form.username,
  password: form.password,
  mobileNo: form.mobile,
  age: form.age,
  gender: form.gender.charAt(0).toUpperCase() + form.gender.slice(1).toLowerCase(), // ensures "Male" not "male"
  aadharNo: form.aadhar,
};
await registerTourist(payload);
    alert("✅ Registration successful!");
    navigate("/");

  } catch (error) {
    const errMsg =
      error.response?.data?.message || "Registration failed. Try again.";
    alert("❌ " + errMsg);
    console.error("Registration error:", error);
  }
}
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #93c5fd 0%, #fbc2eb 100%)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "36px 32px",
          borderRadius: "16px",
          boxShadow: "0 6px 24px rgba(0,0,0,0.10)",
          minWidth: "340px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "10px",
            color: "#2563eb",
            fontWeight: 700,
            fontSize: "2rem",
            letterSpacing: "1px",
          }}
        >
          Register
        </h2>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #dbeafe",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        {errors.username && (
          <div style={{ color: "red", fontSize: "0.9rem" }}>{errors.username}</div>
        )}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          minLength={6}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #dbeafe",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        {errors.password && (
          <div style={{ color: "red", fontSize: "0.9rem" }}>{errors.password}</div>
        )}
        <input
          type="text"
          name="aadhar"
          placeholder="Aadhaar Number"
          value={form.aadhar}
          onChange={handleChange}
          maxLength={12}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #dbeafe",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        {errors.aadhar && (
          <div style={{ color: "red", fontSize: "0.9rem" }}>{errors.aadhar}</div>
        )}
        <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
          required
          maxLength={10}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #dbeafe",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        {errors.mobile && (
          <div style={{ color: "red", fontSize: "0.9rem" }}>{errors.mobile}</div>
        )}
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #dbeafe",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        {errors.age && (
          <div style={{ color: "red", fontSize: "0.9rem" }}>{errors.age}</div>
        )}
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #dbeafe",
            fontSize: "1rem",
            outline: "none",
            background: "#f1f5f9",
            color: "#111827",
          }}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && (
          <div style={{ color: "red", fontSize: "0.9rem" }}>{errors.gender}</div>
        )}
        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "8px",
            background: "linear-gradient(90deg, #2563eb 0%, #38bdf8 100%)",
            color: "#fff",
            fontWeight: 700,
            fontSize: "1.1rem",
            border: "none",
            cursor: "pointer",
            marginTop: "8px",
            boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
            transition: "background 0.2s",
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}