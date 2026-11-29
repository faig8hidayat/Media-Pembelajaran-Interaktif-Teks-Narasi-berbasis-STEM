export type ScreenId =
  | 'opening'
  | 'instructions'
  | 'objectives'
  | 'materials'
  | 'mission-map'
  | 'story-stage'
  | 'storyboard-game'
  | 'final-exam'
  | 'results';

export type GraphicsQuality = 'high' | 'medium' | 'low';
export type CameraPreset = 'wide' | 'closeup' | 'clue';

export type StemDiscipline = 'Science' | 'Technology' | 'Engineering' | 'Mathematics' | 'STEM Synthesis';

export interface IntrinsicElement {
  id: string;
  title: string;
  badge: string;
  color: string;
  border: string;
  definition: string;
  indicators: string[];
  example: string;
  stemConnection: {
    pillar: StemDiscipline;
    summary: string;
  };
}

export interface StemPillarInfo {
  id: StemDiscipline;
  code: 'S' | 'T' | 'E' | 'M';
  title: string;
  subtitle: string;
  description: string;
  narrativeRole: string;
  accentClass: string;
}

export interface Clue3D {
  id: string;
  name: string;
  hint: string;
  stemFact: string;
  pos: [number, number, number];
}

export interface DialogueLine {
  speaker: string;
  role: string;
  color: string;
  line: string;
}

export interface SceneQuestion {
  q: string;
  category: 'Unsur Intrinsik' | 'Integrasi STEM';
  options: string[];
  correct: number;
  explanation: string;
  hint: string;
}

export interface StoryScene {
  id: number;
  sceneNumber: string;
  title: string;
  plotStage: string;
  intrinsicFocus: string;
  stemFocus: {
    pillar: StemDiscipline;
    title: string;
    concept: string;
    formulaOrPrinciple: string;
    taskDescription: string;
  };
  settingInfo: {
    tempat: string;
    waktu: string;
    suasana: string;
  };
  narrativeText: string;
  dialogues: DialogueLine[];
  clues3D: Clue3D[];
  challenge: {
    instruction: string;
    questions: SceneQuestion[];
  };
}

export interface ExamQuestion {
  element: string;
  stemTag?: StemDiscipline;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface MasteryStat {
  correct: number;
  total: number;
}

export interface GameState {
  studentName: string;
  studentClass: string;
  freeMode: boolean;
  hp: number;
  maxHp: number;
  score: number;
  correctCount: number;
  wrongCount: number;
  completedScenes: number[];
  completedStemLabs: number[];
  discoveredClues: Record<string, boolean>;
  storyboardCompleted: boolean;
  examCompleted: boolean;
  examScore: number;
  elementMastery: Record<string, MasteryStat>;
  stemMastery: Record<'Science' | 'Technology' | 'Engineering' | 'Mathematics', MasteryStat>;
  reflectionText: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'warning' | 'info';
}
