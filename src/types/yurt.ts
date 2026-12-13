export type Language = 'ky' | 'en';

export type LocalizedText = {
  ky: string;
  en: string;
};

export type YurtPartId =
  | 'kerege'
  | 'uuk'
  | 'tunduk'
  | 'bosogo'
  | 'tuurduk'
  | 'uzuk'
  | 'tunduk_jabuu';

export interface YurtComponentInfo {
  id: YurtPartId;
  order: string;
  kyrgyzName: string;
  englishName: string;
  material: LocalizedText;
  dimensions: LocalizedText;
  description: LocalizedText;
  functionText: LocalizedText;
  culturalNote: LocalizedText;
  accentColor: string;
}

export interface BuildStage {
  id: string;
  stepNumber: number;
  partId: YurtPartId | 'interior';
  title: LocalizedText;
  instruction: LocalizedText;
  hint: LocalizedText;
  successNote: LocalizedText;
  options: {
    id: string;
    label: LocalizedText;
    materialTag: LocalizedText;
    isCorrect: boolean;
    errorFeedback: LocalizedText;
  }[];
}

export interface InteriorArtifact {
  id: string;
  kyrgyzName: string;
  englishName: string;
  zone: LocalizedText;
  yaw: number; // -180 to 180 degrees in panoramic scene
  pitch: number; // -45 to 45 degrees
  material: LocalizedText;
  functionText: LocalizedText;
  culturalSignificance: LocalizedText;
}

export interface CultureChapter {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  imageCaption: LocalizedText;
  summary: LocalizedText;
  paragraphs: LocalizedText[];
  keyFactLabel: LocalizedText;
  keyFactValue: LocalizedText;
}

export interface QuizQuestion {
  id: number;
  topic: LocalizedText;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}
