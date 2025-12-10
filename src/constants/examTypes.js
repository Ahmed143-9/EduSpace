export const EXAM_TYPES = {
  MCQ: 'mcq',
  WRITTEN: 'written',
  CODING: 'coding',
  ASSIGNMENT: 'assignment',
};

export const EXAM_TYPE_DETAILS = {
  [EXAM_TYPES.MCQ]: {
    id: EXAM_TYPES.MCQ,
    name: 'Multiple Choice Questions',
    description: 'Traditional multiple choice questions with single or multiple correct answers',
    durationOptions: [15, 30, 45, 60, 90, 120], // in minutes
  },
  [EXAM_TYPES.WRITTEN]: {
    id: EXAM_TYPES.WRITTEN,
    name: 'Written Exam',
    description: 'Subjective questions requiring written answers',
    durationOptions: [30, 60, 90, 120, 180], // in minutes
  },
  [EXAM_TYPES.CODING]: {
    id: EXAM_TYPES.CODING,
    name: 'Coding Test',
    description: 'Programming challenges requiring code solutions',
    durationOptions: [30, 60, 90, 120, 180], // in minutes
  },
  [EXAM_TYPES.ASSIGNMENT]: {
    id: EXAM_TYPES.ASSIGNMENT,
    name: 'Assignment',
    description: 'Take-home assignments with extended deadlines',
    durationOptions: [], // Variable duration
  },
};

export default EXAM_TYPES;