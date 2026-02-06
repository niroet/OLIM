import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { modules } from "../data/modules";
import { useProgress } from "../hooks/useProgress";
import type { ModuleStep } from "../data/types";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Users,
  GitBranch,
  HelpCircle,
  CheckCircle,
} from "lucide-react";

const STEPS: { key: ModuleStep; label: string; icon: typeof BookOpen }[] = [
  { key: "overview", label: "Überblick", icon: BookOpen },
  { key: "contact", label: "Erfahrungsbericht", icon: Users },
  { key: "scenario", label: "Szenario", icon: GitBranch },
  { key: "quiz", label: "Reflexion", icon: HelpCircle },
  { key: "complete", label: "Abschluss", icon: CheckCircle },
];

export default function ModuleView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const mod = modules.find((m) => m.id === id);
  const { markStep, setScenarioIndex, setQuizScore } = useProgress();

  const [currentStep, setCurrentStep] = useState(0);
  const [scenarioStep, setScenarioStep] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<(number | null)[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (mod) {
      setQuizAnswers(new Array(mod.quiz.length).fill(null));
    }
  }, [mod]);

  if (!mod || !mod.available) {
    navigate("/dashboard");
    return null;
  }

  const stepKey = STEPS[currentStep].key;

  const handleNext = () => {
    markStep(mod.id, stepKey);
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((s) => s + 1);
      setSelectedChoice(null);
      setScenarioStep(0);
      window.scrollTo(0, 0);
    }
  };

  const canProceed = () => {
    if (stepKey === "scenario") {
      return scenarioStep >= mod.scenario.length;
    }
    if (stepKey === "quiz") {
      return quizSubmitted;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-semibold text-gray-900 text-sm truncate">
              {mod.title}
            </h1>
          </div>
          <span className="text-xs text-gray-400 shrink-0">
            {currentStep + 1}/{STEPS.length}
          </span>
        </div>
        {/* Step indicator */}
        <div className="max-w-3xl mx-auto px-4 pb-3">
          <div className="flex gap-1.5">
            {STEPS.map((s, i) => (
              <div
                key={s.key}
                className={`h-1 rounded-full flex-1 transition-colors ${
                  i < currentStep
                    ? "bg-teal-500"
                    : i === currentStep
                      ? "bg-teal-400"
                      : "bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {/* Step label */}
        <div className="flex items-center gap-2 mb-4">
          {(() => {
            const Icon = STEPS[currentStep].icon;
            return <Icon className="w-5 h-5 text-teal-600" />;
          })()}
          <h2 className="text-sm font-semibold text-teal-700 uppercase tracking-wider">
            {STEPS[currentStep].label}
          </h2>
        </div>

        {/* Step content */}
        {stepKey === "overview" && <OverviewStep mod={mod} />}
        {stepKey === "contact" && <ContactStep mod={mod} />}
        {stepKey === "scenario" && (
          <ScenarioStep
            mod={mod}
            scenarioStep={scenarioStep}
            selectedChoice={selectedChoice}
            onSelect={(i) => setSelectedChoice(i)}
            onNextScenario={() => {
              const next = scenarioStep + 1;
              setScenarioStep(next);
              setScenarioIndex(mod.id, next);
              setSelectedChoice(null);
            }}
          />
        )}
        {stepKey === "quiz" && (
          <QuizStep
            mod={mod}
            answers={quizAnswers}
            submitted={quizSubmitted}
            onAnswer={(qi, ai) => {
              const next = [...quizAnswers];
              next[qi] = ai;
              setQuizAnswers(next);
            }}
            onSubmit={() => {
              setQuizSubmitted(true);
              const score = quizAnswers.reduce<number>(
                (acc, a, i) => acc + (a === mod.quiz[i].correctIndex ? 1 : 0),
                0,
              );
              setQuizScore(mod.id, score);
            }}
          />
        )}
        {stepKey === "complete" && <CompleteStep mod={mod} />}

        {/* Navigation */}
        <div className="mt-8 flex justify-between items-center">
          {currentStep > 0 && stepKey !== "complete" ? (
            <button
              onClick={() => {
                setCurrentStep((s) => s - 1);
                setSelectedChoice(null);
                window.scrollTo(0, 0);
              }}
              className="text-gray-500 hover:text-gray-700 text-sm flex items-center gap-1 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Zurück
            </button>
          ) : (
            <div />
          )}

          {stepKey === "complete" ? (
            <button
              onClick={() => {
                markStep(mod.id, "complete");
                navigate("/dashboard");
              }}
              className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              Zum Dashboard <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`px-6 py-3 font-semibold rounded-xl transition-colors flex items-center gap-2 cursor-pointer ${
                canProceed()
                  ? "bg-teal-600 hover:bg-teal-700 text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Weiter <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

/* ---------- Sub-components ---------- */

function OverviewStep({ mod }: { mod: (typeof modules)[0] }) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{mod.title}</h3>
        <p className="text-gray-700 leading-relaxed">
          {mod.overview.description}
        </p>
      </div>

      <div className="bg-teal-50 rounded-2xl p-6 border border-teal-100">
        <h4 className="font-semibold text-teal-800 mb-2">
          Wie häufig ist das?
        </h4>
        <p className="text-teal-700 text-sm leading-relaxed">
          {mod.overview.prevalence}
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h4 className="font-semibold text-gray-900 mb-3">Typische Anzeichen</h4>
        <ul className="space-y-2">
          {mod.overview.symptoms.map((s, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-gray-700 text-sm"
            >
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
        <h4 className="font-semibold text-amber-800 mb-2">
          Was Betroffene erleben
        </h4>
        <p className="text-amber-900/80 text-sm leading-relaxed italic">
          {mod.overview.whatTheyExperience}
        </p>
      </div>
    </div>
  );
}

function ContactStep({ mod }: { mod: (typeof modules)[0] }) {
  const story = mod.contactStory;
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-lg">
            {story.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{story.name}</h3>
            <p className="text-xs text-gray-500">Erfahrungsbericht</p>
          </div>
        </div>

        <blockquote className="text-gray-700 leading-relaxed text-lg italic border-l-4 border-teal-400 pl-4 my-4">
          {story.quote}
        </blockquote>

        <p className="text-sm text-gray-500 mt-4">{story.context}</p>
      </div>

      <div className="bg-gray-100 rounded-2xl p-6 border border-gray-200 text-center">
        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gray-200 flex items-center justify-center">
          <Users className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-sm text-gray-500">
          In der Vollversion: Video-Interview mit {story.name}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Platzhalter — Prototyp-Version
        </p>
      </div>
    </div>
  );
}

function ScenarioStep({
  mod,
  scenarioStep,
  selectedChoice,
  onSelect,
  onNextScenario,
}: {
  mod: (typeof modules)[0];
  scenarioStep: number;
  selectedChoice: number | null;
  onSelect: (i: number) => void;
  onNextScenario: () => void;
}) {
  if (scenarioStep >= mod.scenario.length) {
    return (
      <div className="bg-teal-50 rounded-2xl p-8 border border-teal-100 text-center">
        <CheckCircle className="w-12 h-12 text-teal-500 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-teal-800">
          Szenario abgeschlossen
        </h3>
        <p className="text-teal-600 text-sm mt-2">
          Sie haben alle Situationen durchgespielt. Weiter zur Reflexion.
        </p>
      </div>
    );
  }

  const scenario = mod.scenario[scenarioStep];

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-xs text-gray-400 mb-2">
          Situation {scenarioStep + 1} von {mod.scenario.length}
        </p>
        <p className="text-gray-800 leading-relaxed">{scenario.situation}</p>
      </div>

      <div className="space-y-3">
        {scenario.choices.map((choice, i) => {
          const isSelected = selectedChoice === i;
          return (
            <button
              key={i}
              onClick={() => selectedChoice === null && onSelect(i)}
              disabled={selectedChoice !== null}
              className={`w-full text-left rounded-xl p-4 border transition-all cursor-pointer ${
                isSelected
                  ? choice.isGood
                    ? "bg-emerald-50 border-emerald-300"
                    : "bg-red-50 border-red-300"
                  : selectedChoice !== null
                    ? choice.isGood
                      ? "bg-emerald-50/50 border-emerald-200"
                      : "bg-white border-gray-100 opacity-60"
                    : "bg-white border-gray-200 hover:border-teal-300 hover:shadow-sm"
              }`}
            >
              <p className="text-gray-800 text-sm">{choice.text}</p>
              {selectedChoice !== null && (
                <p
                  className={`text-xs mt-2 leading-relaxed ${
                    choice.isGood ? "text-emerald-700" : "text-red-700"
                  } ${isSelected || choice.isGood ? "" : "hidden"}`}
                >
                  {choice.feedback}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {selectedChoice !== null && (
        <div className="text-center pt-2">
          <button
            onClick={onNextScenario}
            className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
          >
            {scenarioStep + 1 < mod.scenario.length
              ? "Nächste Situation"
              : "Szenarien abschließen"}
          </button>
        </div>
      )}
    </div>
  );
}

function QuizStep({
  mod,
  answers,
  submitted,
  onAnswer,
  onSubmit,
}: {
  mod: (typeof modules)[0];
  answers: (number | null)[];
  submitted: boolean;
  onAnswer: (qi: number, ai: number) => void;
  onSubmit: () => void;
}) {
  const allAnswered = answers.every((a) => a !== null);
  const score = submitted
    ? answers.reduce<number>(
        (acc, a, i) => acc + (a === mod.quiz[i].correctIndex ? 1 : 0),
        0,
      )
    : 0;

  return (
    <div className="space-y-6">
      {mod.quiz.map((q, qi) => (
        <div
          key={qi}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3"
        >
          <p className="text-gray-800 font-medium">
            {qi + 1}. {q.question}
          </p>
          <div className="space-y-2">
            {q.options.map((opt, oi) => {
              const isSelected = answers[qi] === oi;
              const isCorrect = oi === q.correctIndex;
              return (
                <button
                  key={oi}
                  onClick={() => !submitted && onAnswer(qi, oi)}
                  disabled={submitted}
                  className={`w-full text-left rounded-lg px-4 py-3 text-sm border transition-all cursor-pointer ${
                    submitted
                      ? isCorrect
                        ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                        : isSelected
                          ? "bg-red-50 border-red-300 text-red-800"
                          : "bg-gray-50 border-gray-100 text-gray-400"
                      : isSelected
                        ? "bg-teal-50 border-teal-300 text-teal-800"
                        : "bg-gray-50 border-gray-200 hover:border-teal-300 text-gray-700"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {submitted && (
            <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
              {q.explanation}
            </p>
          )}
        </div>
      ))}

      {!submitted ? (
        <div className="text-center">
          <button
            onClick={onSubmit}
            disabled={!allAnswered}
            className={`px-6 py-3 font-semibold rounded-xl transition-colors cursor-pointer ${
              allAnswered
                ? "bg-teal-600 hover:bg-teal-700 text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Antworten prüfen
          </button>
        </div>
      ) : (
        <div className="bg-teal-50 rounded-2xl p-6 border border-teal-100 text-center">
          <p className="text-lg font-semibold text-teal-800">
            {score} von {mod.quiz.length} richtig
          </p>
          <p className="text-teal-600 text-sm mt-1">
            {score === mod.quiz.length
              ? "Hervorragend!"
              : score >= mod.quiz.length / 2
                ? "Gut gemacht! Lesen Sie die Erklärungen für die verfehlten Fragen."
                : "Schauen Sie sich die Erklärungen an — jede Frage ist eine Lernchance."}
          </p>
        </div>
      )}
    </div>
  );
}

function CompleteStep({ mod }: { mod: (typeof modules)[0] }) {
  return (
    <div className="text-center py-8 space-y-6">
      <div
        className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${mod.color} flex items-center justify-center`}
      >
        <CheckCircle className="w-10 h-10 text-white" />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900">
          Modul abgeschlossen
        </h3>
        <p className="text-gray-600 mt-2">
          Sie haben das Modul <strong>„{mod.title}"</strong> erfolgreich
          durchgearbeitet.
        </p>
      </div>
      <div className="bg-teal-50 rounded-2xl p-6 border border-teal-100 max-w-md mx-auto">
        <p className="text-teal-800 text-sm leading-relaxed">
          Denken Sie daran: Jede freundliche Begegnung kann für Betroffene einen
          Unterschied machen. Sie müssen nicht alles wissen — manchmal reicht
          es, einfach da zu sein.
        </p>
      </div>
    </div>
  );
}
