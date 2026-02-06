import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield } from "lucide-react";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("olim-user", name || "Teilnehmer/in");
    } catch {
      /* ignore */
    }
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-800 via-brand-900 to-accent-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* INVG-inspired gradient bar at top */}
        <div className="h-1.5 rounded-full mb-8 bg-gradient-to-r from-brand-800 via-brand-400 to-cta-500" />

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur mb-4">
            <Shield className="w-8 h-8 text-brand-200" />
          </div>
          <h1 className="text-3xl font-bold text-white">OLIM</h1>
          <p className="text-brand-200 mt-1 text-lg">Awareness Trainer</p>
          <p className="text-brand-300 mt-2 text-sm">
            Psychische Gesundheit verstehen. Menschen im ÖPNV besser
            unterstützen.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ihr Name"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition text-gray-900 text-base"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Passwort
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Passwort eingeben"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition text-gray-900 text-base"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-12 py-3 bg-cta-600 hover:bg-cta-500 text-white font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Anmelden
          </button>

          <p className="text-center text-sm text-gray-500">
            Demo-Version — Beliebige Daten verwenden
          </p>
        </form>
      </div>
    </div>
  );
}
