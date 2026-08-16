import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaMapMarkedAlt, FaGoogle, FaFacebookF, FaApple, FaEnvelope, FaLock } from "react-icons/fa";
import { loginUser } from "../services/authService";
import "./Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const next = {};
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
      const data = await loginUser(form);
      if (data?.token) {
        localStorage.setItem("tg_token", data.token);
        localStorage.setItem("tg_user", JSON.stringify(data.user));
      }
      navigate("/");
    } catch (err) {
      // Backend belum tersedia — tampilkan pesan generik yang ramah.
      setServerError(
        "Tidak dapat terhubung ke server. Pastikan backend berjalan di http://localhost:5000."
      );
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
        <h1 className="auth-title">Selamat Datang Kembali</h1>
        <p className="auth-subtitle">Masuk untuk melanjutkan petualanganmu</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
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

          {serverError && <p className="auth-server-error">{serverError}</p>}

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <div className="auth-divider"><span>atau masuk dengan</span></div>

        <div className="auth-social">
          <button type="button" className="auth-social-btn"><FaGoogle /></button>
          <button type="button" className="auth-social-btn"><FaFacebookF /></button>
          <button type="button" className="auth-social-btn"><FaApple /></button>
        </div>

        <p className="auth-switch">
          Belum punya akun? <Link to="/register">Daftar</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
