import { useNavigate } from "react-router-dom";
import { modules } from "../data/modules";
import { useProgress } from "../hooks/useProgress";
import { TOTAL_STEPS } from "../data/types";
import { CheckCircle, Lock, Award, LogOut, ChevronRight } from "lucide-react";

function moduleGradient(mod: (typeof modules)[0]) {
  return {
    background: `linear-gradient(135deg, ${mod.color.from}, ${mod.color.to})`,
  };
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { progress, completedCount, resetProgress } = useProgress();
  const availableModules = modules.filter((m) => m.available);
  const totalAvailable = availableModules.length;
  const progressPercent =
    totalAvailable > 0 ? (completedCount / totalAvailable) * 100 : 0;

  const handleLogout = () => {
    try {
      localStorage.removeItem("olim-user");
    } catch {
      /* ignore */
    }
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* INVG gradient bar */}
      <div className="h-1.5 bg-gradient-to-r from-brand-800 via-brand-400 to-cta-500" />

      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #003874, #007CB5)",
              }}
            >
              <span className="text-white font-bold text-sm">O</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900 leading-tight">OLIM</h1>
              <p className="text-xs text-gray-600">Awareness Trainer</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            aria-label="Abmelden"
            className="min-w-11 min-h-11 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors cursor-pointer rounded-lg"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Progress overview */}
        <div
          className="rounded-2xl p-6 text-white"
          style={{ background: "linear-gradient(135deg, #003874, #005EAD)" }}
        >
          <div className="flex items-start sm:items-center justify-between gap-3 flex-col sm:flex-row">
            <div>
              <h2 className="text-lg font-semibold">Ihr Fortschritt</h2>
              <p className="text-brand-200 text-sm mt-1">
                {completedCount} von {totalAvailable} Modulen abgeschlossen
              </p>
            </div>
            {completedCount >= totalAvailable && (
              <button
                onClick={() => navigate("/zertifikat")}
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur min-h-11 px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <Award className="w-5 h-5" />
                <span className="text-sm font-medium">Zertifikat</span>
              </button>
            )}
          </div>
          <div
            className="w-full bg-white/20 rounded-full h-3 mt-4"
            role="progressbar"
            aria-valuenow={completedCount}
            aria-valuemax={totalAvailable}
            aria-label={`${completedCount} von ${totalAvailable} Modulen abgeschlossen`}
          >
            <div
              className="bg-cta-400 rounded-full h-3 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Module list */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Module
          </h3>
          <div className="space-y-3">
            {modules.map((mod) => {
              const modProgress = progress[mod.id];
              const isCompleted = modProgress?.completed;
              const stepsCount = modProgress?.completedSteps?.length || 0;

              return (
                <button
                  key={mod.id}
                  onClick={() => mod.available && navigate(`/modul/${mod.id}`)}
                  disabled={!mod.available}
                  className={`w-full text-left rounded-xl p-4 flex items-center gap-4 transition-all min-h-[72px] ${
                    mod.available
                      ? "bg-white shadow-sm hover:shadow-md border border-gray-100 cursor-pointer"
                      : "bg-gray-100 cursor-not-allowed"
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={
                      mod.available
                        ? moduleGradient(mod)
                        : { background: "#d1d5db" }
                    }
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : !mod.available ? (
                      <Lock className="w-5 h-5 text-white/70" />
                    ) : (
                      <span>{mod.icon}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4
                      className={`font-semibold truncate ${mod.available ? "text-gray-900" : "text-gray-500"}`}
                    >
                      {mod.title}
                    </h4>
                    <p
                      className={`text-sm truncate ${mod.available ? "text-gray-600" : "text-gray-400"}`}
                    >
                      {mod.subtitle}
                    </p>
                    {mod.available && stepsCount > 0 && !isCompleted && (
                      <div className="mt-1.5 flex items-center gap-2">
                        <div
                          className="flex-1 bg-gray-100 rounded-full h-1.5 max-w-[120px]"
                          role="progressbar"
                          aria-valuenow={stepsCount}
                          aria-valuemax={TOTAL_STEPS}
                          aria-label={`${stepsCount} von ${TOTAL_STEPS} Schritten`}
                        >
                          <div
                            className="bg-brand-500 rounded-full h-1.5 transition-all"
                            style={{
                              width: `${(stepsCount / TOTAL_STEPS) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-gray-600">
                          {stepsCount}/{TOTAL_STEPS}
                        </span>
                      </div>
                    )}
                  </div>
                  {mod.available && (
                    <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset (dev) */}
        <div className="text-center pt-4 pb-8">
          <button
            onClick={resetProgress}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer min-h-11 px-4"
          >
            Fortschritt zurücksetzen (Demo)
          </button>
        </div>
      </main>
    </div>
  );
}
