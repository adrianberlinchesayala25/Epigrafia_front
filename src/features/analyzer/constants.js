export const API_URL =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:8000"
    : "https://epigrafia-back.onrender.com";

export const LANGUAGE_LABELS = ["Español", "Inglés", "Francés", "Alemán"];

export const ACCENT_LABELS = [
  "Castellano (ES)",
  "Rioplatense (AR/UY)",
  "Británico (UK)",
  "Americano (US)",
  "Parisino (FR)",
  "Québécois (CA)",
  "Hochdeutsch (DE)",
  "Österreichisch (AT)",
];
