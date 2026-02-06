import { useNavigate } from "react-router-dom";
import { useProgress } from "../hooks/useProgress";
import { modules } from "../data/modules";
import { Award, ArrowLeft, Download } from "lucide-react";

export default function Certificate() {
  const navigate = useNavigate();
  const { progress, completedCount } = useProgress();
  const availableModules = modules.filter((m) => m.available);
  const totalAvailable = availableModules.length;
  const earned = completedCount >= totalAvailable;

  const user = (() => {
    try {
      return localStorage.getItem("olim-user") || "Teilnehmer/in";
    } catch {
      return "Teilnehmer/in";
    }
  })();

  // Find the latest completedAt date from all completed modules
  const completionDate = (() => {
    const dates = Object.values(progress)
      .filter((p) => p.completed && p.completedAt)
      .map((p) => p.completedAt!)
      .sort();
    if (dates.length > 0) {
      return new Date(dates[dates.length - 1]).toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    }
    return new Date().toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  })();

  if (!earned) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-sm">
          <Award className="w-16 h-16 text-gray-300 mx-auto" />
          <h2 className="text-xl font-bold text-gray-900">
            Noch nicht freigeschaltet
          </h2>
          <p className="text-gray-600 text-sm">
            Schließen Sie alle {totalAvailable} verfügbaren Module ab, um Ihr
            Zertifikat zu erhalten. Aktuell: {completedCount}/{totalAvailable}
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="min-h-12 px-5 py-3 bg-brand-800 hover:bg-brand-700 text-white font-medium rounded-xl transition-colors cursor-pointer"
          >
            Zurück zum Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-800 via-brand-900 to-accent-700 flex flex-col items-center justify-center p-4">
      {/* Back button — relative, not absolute */}
      <div className="w-full max-w-lg mb-4">
        <button
          onClick={() => navigate("/dashboard")}
          aria-label="Zurück zum Dashboard"
          className="min-h-11 px-3 py-2 text-brand-200 hover:text-white flex items-center gap-1 text-sm transition-colors cursor-pointer rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </button>
      </div>

      <div className="certificate-card bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* INVG-style gradient ribbon */}
        <div className="h-2 bg-gradient-to-r from-brand-800 via-brand-400 to-cta-500" />

        <div className="p-6 sm:p-10 text-center space-y-6">
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full shadow-lg"
            style={{ background: "linear-gradient(135deg, #003874, #007CB5)" }}
          >
            <Award className="w-10 h-10 text-white" />
          </div>

          <div>
            <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">
              Zertifikat
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              OLIM Awareness Trainer
            </h1>
          </div>

          <div className="border-t border-b border-gray-100 py-6 space-y-1">
            <p className="text-gray-600 text-sm">
              Hiermit wird bescheinigt, dass
            </p>
            <p className="text-xl font-semibold text-brand-800">{user}</p>
            <p className="text-gray-600 text-sm">
              erfolgreich {totalAvailable} Module zum Thema psychische
              Gesundheit im ÖPNV abgeschlossen hat.
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-gray-600">Ausgestellt am</p>
            <p className="font-medium text-gray-700">{completionDate}</p>
          </div>

          <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
            <span>OLIM — Awareness Trainer</span>
            <span aria-hidden="true">·</span>
            <span>Prototyp-Version</span>
          </div>
        </div>

        <div className="h-2 bg-gradient-to-r from-brand-800 via-brand-400 to-cta-500" />
      </div>

      <button className="mt-6 min-h-11 flex items-center gap-2 text-brand-200 hover:text-white text-sm transition-colors cursor-pointer px-4 py-2 rounded-lg">
        <Download className="w-4 h-4" /> PDF-Download (in Vollversion)
      </button>
    </div>
  );
}
