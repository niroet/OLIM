import { useNavigate } from 'react-router-dom'
import { modules } from '../data/modules'
import { useProgress } from '../hooks/useProgress'
import { CheckCircle, Lock, Award, LogOut, ChevronRight } from 'lucide-react'

export default function Dashboard() {
  const navigate = useNavigate()
  const { progress, completedCount, resetProgress } = useProgress()
  const availableModules = modules.filter((m) => m.available)
  const totalAvailable = availableModules.length

  const handleLogout = () => {
    localStorage.removeItem('olim-user')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">O</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900 leading-tight">OLIM</h1>
              <p className="text-xs text-gray-500">Awareness Trainer</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Progress overview */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">Ihr Fortschritt</h2>
              <p className="text-teal-100 text-sm mt-1">
                {completedCount} von {totalAvailable} Modulen abgeschlossen
              </p>
            </div>
            {completedCount >= totalAvailable && (
              <button
                onClick={() => navigate('/zertifikat')}
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                <Award className="w-5 h-5" />
                <span className="text-sm font-medium">Zertifikat</span>
              </button>
            )}
          </div>
          <div className="w-full bg-teal-800/40 rounded-full h-3">
            <div
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${(completedCount / totalAvailable) * 100}%` }}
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
              const modProgress = progress[mod.id]
              const isCompleted = modProgress?.completed
              const stepsCount = modProgress?.completedSteps?.length || 0

              return (
                <button
                  key={mod.id}
                  onClick={() => mod.available && navigate(`/modul/${mod.id}`)}
                  disabled={!mod.available}
                  className={`w-full text-left rounded-xl p-4 flex items-center gap-4 transition-all cursor-pointer ${
                    mod.available
                      ? 'bg-white shadow-sm hover:shadow-md border border-gray-100'
                      : 'bg-gray-100 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-xl shrink-0`}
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
                    <h4 className="font-semibold text-gray-900 truncate">{mod.title}</h4>
                    <p className="text-sm text-gray-500 truncate">{mod.subtitle}</p>
                    {mod.available && stepsCount > 0 && !isCompleted && (
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 max-w-[120px]">
                          <div
                            className="bg-teal-500 rounded-full h-1.5 transition-all"
                            style={{ width: `${(stepsCount / 5) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-400">{stepsCount}/5</span>
                      </div>
                    )}
                  </div>
                  {mod.available && (
                    <ChevronRight className="w-5 h-5 text-gray-300 shrink-0" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Reset (dev) */}
        <div className="text-center pt-4 pb-8">
          <button
            onClick={resetProgress}
            className="text-xs text-gray-400 hover:text-gray-500 transition-colors cursor-pointer"
          >
            Fortschritt zurücksetzen (Demo)
          </button>
        </div>
      </main>
    </div>
  )
}
