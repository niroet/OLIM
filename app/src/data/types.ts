export interface ContactStory {
  name: string
  quote: string
  context: string
}

export interface ScenarioChoice {
  text: string
  feedback: string
  isGood: boolean
}

export interface ScenarioStep {
  situation: string
  choices: ScenarioChoice[]
}

export interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface Module {
  id: string
  title: string
  subtitle: string
  icon: string
  color: string
  available: boolean
  overview: {
    description: string
    prevalence: string
    symptoms: string[]
    whatTheyExperience: string
  }
  contactStory: ContactStory
  scenario: ScenarioStep[]
  quiz: QuizQuestion[]
}

export type ModuleStep = 'overview' | 'contact' | 'scenario' | 'quiz' | 'complete'

export interface ModuleProgress {
  completedSteps: ModuleStep[]
  completed: boolean
  scenarioIndex: number
  quizScore?: number
}

export type AllProgress = Record<string, ModuleProgress>
