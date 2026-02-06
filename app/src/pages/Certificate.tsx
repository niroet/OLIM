import { useNavigate } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { modules } from '../data/modules'
import { Award, ArrowLeft, Download } from 'lucide-react'

export default function Certificate() {
  const navigate = useNavigate()
  const { completedCount } = useProgress()
  const availableModules = modules.filter((m) => m.available)
  const totalAvailable = availableModules.length
  const earned = completedCount >= totalAvailable

  const user = localStorage.getItem('olim-user') || 'Teilnehmer/in'
  const date = new Date().toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  if (!earned) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Award className="w-16 h-16 text-gray-300 mx-auto" />
          <h2 className="text-xl font-bold text-gray-900">Noch nicht freigeschaltet</h2>
          <p className="text-gray-500 text-sm max-w-sm">
            Schließen Sie alle {totalAvailable} verfügbaren Module ab, um Ihr Zertifikat zu
            erhalten. Aktuell: {completedCount}/{totalAvailable}
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-xl transition-colors cursor-pointer"
          >
            Zurück zum Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-700 via-teal-800 to-teal-900 flex flex-col items-center justify-center p-4">
      <button
        onClick={() => navigate('/dashboard')}
        className="absolute top-4 left-4 text-teal-200 hover:text-white flex items-center gap-1 text-sm transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Dashboard
      </button>

      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Gold ribbon */}
        <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 h-2" />

        <div className="p-8 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg">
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
            <p className="text-gray-500 text-sm">Hiermit wird bescheinigt, dass</p>
            <p className="text-xl font-semibold text-teal-700">{user}</p>
            <p className="text-gray-500 text-sm">
              erfolgreich {totalAvailable} Module zum Thema psychische Gesundheit im ÖPNV
              abgeschlossen hat.
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-gray-500">Ausgestellt am</p>
            <p className="font-medium text-gray-700">{date}</p>
          </div>

          <div className="flex items-center justify-center gap-3 text-xs text-gray-400">
            <span>OLIM — Awareness Trainer</span>
            <span>•</span>
            <span>Prototyp-Version</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 h-2" />
      </div>

      <button className="mt-6 flex items-center gap-2 text-teal-200 hover:text-white text-sm transition-colors cursor-pointer">
        <Download className="w-4 h-4" /> PDF-Download (in Vollversion)
      </button>
    </div>
  )
}
