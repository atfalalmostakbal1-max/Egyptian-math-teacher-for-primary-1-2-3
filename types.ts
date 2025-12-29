
export enum Grade {
  Primary1 = 'Primary 1',
  Primary2 = 'Primary 2',
  Primary3 = 'Primary 3'
}

export enum Language {
  Arabic = 'AR',
  English = 'EN'
}

export enum LessonStep {
  WarmUp = 'Warm-up',
  Concept = 'Explanation',
  Interactive = 'Try it!',
  Activity = 'Activity',
  Practice = 'Practice',
  Challenge = 'Challenge'
}

export interface LessonContent {
  id: string;
  lessonNum: number;
  title: {
    EN: string;
    AR: string;
  };
  toolType: 'counters' | 'graph' | 'placeValue' | 'clock' | 'measurement' | 'arrays' | 'whiteboard';
  data: any;
}

export interface Chapter {
  id: string;
  chapterNum: number;
  title: { EN: string; AR: string };
  lessons: LessonContent[];
}

export interface GradeCurriculum {
  grade: Grade;
  chapters: Chapter[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
