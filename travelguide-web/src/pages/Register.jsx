import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaMapMarkedAlt, FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { registerUser } from "../services/authService";
import "./Auth.css";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) {
      next.fullName = "Nama lengkap wajib diisi.";
    }
    if (!form.email.trim()) {
      next.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Format email tidak valid.";
    }
    if (!form.password) {
      next.password = "Password wajib diisi.";
    } else if (form.password.length < 8) {
      next.password = "Password minimal 8 karakter.";
    }
    if (!form.confirmPassword) {
      next.confirmPassword = "Konfirmasi password wajib diisi.";
    } else if (form.confirmPassword !== form.password) {
      next.confirmPassword = "Konfirmasi password tidak sama.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const data = await registerUser(form);
      if (data?.token) {
        localStorage.setItem("tg_token", data.token);
        localStorage.setItem("tg_user", JSON.stringify(data.user));
      }
      navigate("/login");
   } catch (err) {
  setServerError(err.message || "Terjadi kesalahan.");
} finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          <FaMapMarkedAlt /> TravelGuide
        </Link>
        <h1 className="auth-title">Buat Akun Baru</h1>
        <p className="auth-subtitle">Mulai jelajahi keindahan Indonesia bersama kami</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label className="auth-field">
            <span>Nama Lengkap</span>
            <div className={`auth-input ${errors.fullName ? "has-error" : ""}`}>
              <FaUser />
              <input
                type="text"
                name="fullName"
                placeholder="Nama lengkap kamu"
                value={form.fullName}
                onChange={handleChange}
              />
            </div>
            {errors.fullName && <span className="auth-error">{errors.fullName}</span>}
          </label>

          <label className="auth-field">
            <span>Email</span>
            <div className={`auth-input ${errors.email ? "has-error" : ""}`}>
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="nama@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <span className="auth-error">{errors.email}</span>}
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className={`auth-input ${errors.password ? "has-error" : ""}`}>
              <FaLock />
              <input
                type="password"
                name="password"
                placeholder="Minimal 8 karakter"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            {errors.password && <span className="auth-error">{errors.password}</span>}
          </label>

          <label className="auth-field">
            <span>Konfirmasi Password</span>
            <div className={`auth-input ${errors.confirmPassword ? "has-error" : ""}`}>
              <FaLock />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Ulangi password"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
            {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
          </label>

          {serverError && <p className="auth-server-error">{serverError}</p>}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className="auth-switch">
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
