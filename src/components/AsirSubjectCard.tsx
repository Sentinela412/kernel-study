import React, { useState } from 'react';
import { Exam, StudyMode } from '../types';
import { Play, Brain, X, ChevronRight, Award, Clock, BookOpen, GraduationCap, FileText, Trophy } from 'lucide-react';
import { sound } from '../utils/audio';
import { HARDWARE_UD2_UD3_QUESTIONS, HARDWARE_UD4_UD5_QUESTIONS } from '../data/hardwareEvaluableQuestions';
import {
  HARDWARE_UD1_PRACTICE_TEST_1_QUESTIONS,
  HARDWARE_UD1_PRACTICE_TEST_2_QUESTIONS,
  HARDWARE_UD1_PRACTICE_TEST_3_QUESTIONS,
  HARDWARE_UD1_PRACTICE_TEST_4_QUESTIONS,
  HARDWARE_UD1_PRACTICE_TEST_5_QUESTIONS,
} from '../data/hardwareUd1PracticeQuestions';
import {
  HARDWARE_UD2_PRACTICE_TEST_1_QUESTIONS,
  HARDWARE_UD2_PRACTICE_TEST_2_QUESTIONS,
  HARDWARE_UD2_PRACTICE_TEST_3_QUESTIONS,
  HARDWARE_UD2_PRACTICE_TEST_4_QUESTIONS,
  HARDWARE_UD2_PRACTICE_TEST_5_QUESTIONS,
} from '../data/hardwareUd2PracticeQuestions';
import {
  HARDWARE_UD3_PRACTICE_TEST_1_QUESTIONS,
  HARDWARE_UD3_PRACTICE_TEST_2_QUESTIONS,
  HARDWARE_UD3_PRACTICE_TEST_3_QUESTIONS,
  HARDWARE_UD3_PRACTICE_TEST_4_QUESTIONS,
  HARDWARE_UD3_PRACTICE_TEST_5_QUESTIONS,
} from '../data/hardwareUd3PracticeQuestions';
import {
  HARDWARE_UD4_PRACTICE_TEST_1_QUESTIONS,
  HARDWARE_UD4_PRACTICE_TEST_2_QUESTIONS,
  HARDWARE_UD4_PRACTICE_TEST_3_QUESTIONS,
  HARDWARE_UD4_PRACTICE_TEST_4_QUESTIONS,
  HARDWARE_UD4_PRACTICE_TEST_5_QUESTIONS,
  HARDWARE_UD4_PRACTICE_TEST_6_QUESTIONS,
} from '../data/hardwareUd4PracticeQuestions';
import {
  HARDWARE_UD5_PRACTICE_TEST_1_QUESTIONS,
  HARDWARE_UD5_PRACTICE_TEST_2_QUESTIONS,
  HARDWARE_UD5_PRACTICE_TEST_3_QUESTIONS,
  HARDWARE_UD5_PRACTICE_TEST_4_QUESTIONS,
  HARDWARE_UD5_PRACTICE_TEST_5_QUESTIONS,
} from '../data/hardwareUd5PracticeQuestions';
import {
  IAW_UD1_UD2_UD3_QUESTIONS,
  IAW_UD4_UD5_QUESTIONS,
  IAW_UD6_UD7_QUESTIONS,
} from '../data/iawEvaluableQuestionBanks';
import { IAW_FINAL_EVALUABLE_QUESTIONS } from '../data/iawFinalEvaluableQuestions';
import { IAW_FINAL_2_EVALUABLE_QUESTIONS } from '../data/iawFinal2EvaluableQuestions';
import {
  OS_UD1_UD2_UD3_QUESTIONS,
  OS_UD4_UD5_UD6_QUESTIONS,
  OS_UD7_UD8_QUESTIONS,
} from '../data/operatingSystemsEvaluableQuestions';
import {
  OS_UD1_PRACTICE_TEST_1_QUESTIONS,
  OS_UD1_PRACTICE_TEST_2_QUESTIONS,
  OS_UD1_PRACTICE_TEST_3_QUESTIONS,
} from '../data/osUd1PracticeQuestions';
import {
  OS_UD2_PRACTICE_TEST_1_QUESTIONS,
  OS_UD2_PRACTICE_TEST_2_QUESTIONS,
  OS_UD2_PRACTICE_TEST_3_QUESTIONS,
  OS_UD2_PRACTICE_TEST_4_QUESTIONS,
} from '../data/osUd2PracticeQuestions';
import {
  OS_UD3_PRACTICE_TEST_1_QUESTIONS,
  OS_UD3_PRACTICE_TEST_2_QUESTIONS,
  OS_UD3_PRACTICE_TEST_3_QUESTIONS,
  OS_UD3_PRACTICE_TEST_4_QUESTIONS,
  OS_UD3_PRACTICE_TEST_5_QUESTIONS,
} from '../data/osUd3PracticeQuestions';
import {
  OS_UD4_PRACTICE_TEST_1_QUESTIONS,
  OS_UD4_PRACTICE_TEST_2_QUESTIONS,
  OS_UD4_PRACTICE_TEST_3_QUESTIONS,
  OS_UD4_PRACTICE_TEST_4_QUESTIONS,
  OS_UD4_PRACTICE_TEST_5_QUESTIONS,
} from '../data/osUd4PracticeQuestions';
import {
  OS_UD5_PRACTICE_TEST_1_QUESTIONS,
  OS_UD5_PRACTICE_TEST_2_QUESTIONS,
  OS_UD5_PRACTICE_TEST_3_QUESTIONS,
  OS_UD5_PRACTICE_TEST_4_QUESTIONS,
  OS_UD5_PRACTICE_TEST_5_QUESTIONS,
} from '../data/osUd5PracticeQuestions';
import {
  OS_UD6_PRACTICE_TEST_1_QUESTIONS,
  OS_UD6_PRACTICE_TEST_2_QUESTIONS,
  OS_UD6_PRACTICE_TEST_3_QUESTIONS,
  OS_UD6_PRACTICE_TEST_4_QUESTIONS,
  OS_UD6_PRACTICE_TEST_5_QUESTIONS,
} from '../data/osUd6PracticeQuestions';
import {
  OS_UD7_PRACTICE_TEST_1_QUESTIONS,
  OS_UD7_PRACTICE_TEST_2_QUESTIONS,
  OS_UD7_PRACTICE_TEST_3_QUESTIONS,
  OS_UD7_PRACTICE_TEST_4_QUESTIONS,
  OS_UD7_PRACTICE_TEST_5_QUESTIONS,
} from '../data/osUd7PracticeQuestions';
import {
  OS_UD8_PRACTICE_TEST_1_QUESTIONS,
  OS_UD8_PRACTICE_TEST_2_QUESTIONS,
  OS_UD8_PRACTICE_TEST_3_QUESTIONS,
  OS_UD8_PRACTICE_TEST_4_QUESTIONS,
  OS_UD8_PRACTICE_TEST_5_QUESTIONS,
} from '../data/osUd8PracticeQuestions';
import { OS_FINAL_EVALUABLE_QUESTIONS } from '../data/operatingSystemsFinalEvaluableQuestions';
import { OS_FINAL_2_EVALUABLE_QUESTIONS } from '../data/operatingSystemsFinal2EvaluableQuestions';
import { OS_FINAL_3_EVALUABLE_QUESTIONS } from '../data/operatingSystemsFinal3EvaluableQuestions';
import { GBD_FINAL_EVALUABLE_QUESTIONS } from '../data/gbdFinalEvaluableQuestions';
import { GBD_FINAL_2_EVALUABLE_QUESTIONS } from '../data/gbdFinal2EvaluableQuestions';
import { GBD_UD78_EVALUABLE_TEST_2_QUESTIONS } from '../data/gbdUd78EvaluableTest2Questions';
import { IAW_UD123_EVALUABLE_TEST_2_QUESTIONS } from '../data/iawUd123EvaluableTest2Questions';
import { IAW_UD45_EVALUABLE_TEST_2_QUESTIONS } from '../data/iawUd45EvaluableTest2Questions';
import {
  IAW_UD7_PRACTICE_TEST_1_QUESTIONS,
  IAW_UD7_PRACTICE_TEST_2_QUESTIONS,
  IAW_UD7_PRACTICE_TEST_3_QUESTIONS,
  IAW_UD7_PRACTICE_TEST_4_QUESTIONS,
} from '../data/iawUd7PracticeQuestions';
import {
  IAW_UD6_PRACTICE_TEST_1_QUESTIONS,
  IAW_UD6_PRACTICE_TEST_2_QUESTIONS,
  IAW_UD6_PRACTICE_TEST_3_QUESTIONS,
  IAW_UD6_PRACTICE_TEST_4_QUESTIONS,
} from '../data/iawUd6PracticeQuestions';
import {
  IAW_UD5_PRACTICE_TEST_1_QUESTIONS,
  IAW_UD5_PRACTICE_TEST_2_QUESTIONS,
  IAW_UD5_PRACTICE_TEST_3_QUESTIONS,
  IAW_UD5_PRACTICE_TEST_4_QUESTIONS,
} from '../data/iawUd5PracticeQuestions';
import {
  IAW_UD4_PRACTICE_TEST_1_QUESTIONS,
  IAW_UD4_PRACTICE_TEST_2_QUESTIONS,
  IAW_UD4_PRACTICE_TEST_3_QUESTIONS,
  IAW_UD4_PRACTICE_TEST_4_QUESTIONS,
} from '../data/iawUd4PracticeQuestions';
import {
  IAW_UD3_PRACTICE_TEST_1_QUESTIONS,
  IAW_UD3_PRACTICE_TEST_2_QUESTIONS,
  IAW_UD3_PRACTICE_TEST_3_QUESTIONS,
  IAW_UD3_PRACTICE_TEST_4_QUESTIONS,
} from '../data/iawUd3PracticeQuestions';
import {
  IAW_UD1_PRACTICE_TEST_1_QUESTIONS,
  IAW_UD1_PRACTICE_TEST_2_QUESTIONS,
  IAW_UD1_PRACTICE_TEST_3_QUESTIONS,
  IAW_UD1_PRACTICE_TEST_4_QUESTIONS,
  IAW_UD1_PRACTICE_TEST_5_QUESTIONS,
} from '../data/iawUd1PracticeQuestions';
import {
  IAW_UD2_PRACTICE_TEST_1_QUESTIONS,
  IAW_UD2_PRACTICE_TEST_2_QUESTIONS,
  IAW_UD2_PRACTICE_TEST_3_QUESTIONS,
  IAW_UD2_PRACTICE_TEST_4_QUESTIONS,
} from '../data/iawUd2PracticeQuestions';
import { OS_UD123_EVALUABLE_TEST_2_QUESTIONS } from '../data/osUd123EvaluableTest2Questions';
import { OS_UD456_EVALUABLE_TEST_2_QUESTIONS } from '../data/osUd456EvaluableTest2Questions';
import { OS_UD78_EVALUABLE_TEST_2_QUESTIONS } from '../data/osUd78EvaluableTest2Questions';
import { HARDWARE_UD23_EVALUABLE_TEST_2_QUESTIONS } from '../data/hardwareUd23EvaluableTest2Questions';
import { HARDWARE_UD45_EVALUABLE_TEST_2_QUESTIONS } from '../data/hardwareUd45EvaluableTest2Questions';
import { HARDWARE_FINAL_1_EVALUABLE_QUESTIONS } from '../data/hardwareFinal1EvaluableQuestions';
import { HARDWARE_FINAL_2_EVALUABLE_QUESTIONS } from '../data/hardwareFinal2EvaluableQuestions';

interface AsirSubjectCardProps {
  exam: Exam;
  onStartExam: (exam: Exam, mode: StudyMode) => void;
}

// Submodes for Test Evaluable
type ExamSubMode = 'ud1' | 'ud2' | 'ud3' | 'final';

interface SubModeOption {
  id: ExamSubMode;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const DEFAULT_SUB_MODES: SubModeOption[] = [
  {
    id: 'ud1',
    label: 'Test Evaluable UD1',
    description: 'Unidad Didáctica 1 · Preguntas del primer bloque',
    icon: <BookOpen className="w-5 h-5" />,
    color: 'bg-blue-500/20',
  },
  {
    id: 'ud2',
    label: 'Test Evaluable UD2',
    description: 'Unidad Didáctica 2 · Preguntas del segundo bloque',
    icon: <FileText className="w-5 h-5" />,
    color: 'bg-cyan-500/20',
  },
  {
    id: 'ud3',
    label: 'Test Evaluable UD3',
    description: 'Unidad Didáctica 3 · Preguntas del tercer bloque',
    icon: <GraduationCap className="w-5 h-5" />,
    color: 'bg-purple-500/20',
  },
  {
    id: 'final',
    label: 'Test Evaluable FINAL',
    description: 'Examen completo · Todas las unidades',
    icon: <Trophy className="w-5 h-5" />,
    color: 'bg-amber-500/20',
  },
];

const IAW_UNITS = [
  { num: 1, label: 'UD1. ¡Ponte a prueba!', desc: 'Unidad Didáctica 1 · Repaso con Active Recall', color: 'bg-emerald-500/20' },
  { num: 2, label: 'UD2. ¡Ponte a prueba!', desc: 'Unidad Didáctica 2 · Repaso con Active Recall', color: 'bg-cyan-500/20' },
  { num: 3, label: 'UD3. ¡Ponte a prueba!', desc: 'Unidad Didáctica 3 · Repaso con Active Recall', color: 'bg-blue-500/20' },
  { num: 4, label: 'UD4. ¡Ponte a prueba!', desc: 'Unidad Didáctica 4 · Repaso con Active Recall', color: 'bg-indigo-500/20' },
  { num: 5, label: 'UD5. ¡Ponte a prueba!', desc: 'Unidad Didáctica 5 · Repaso con Active Recall', color: 'bg-purple-500/20' },
  { num: 6, label: 'UD6. ¡Ponte a prueba!', desc: 'Unidad Didáctica 6 · Repaso con Active Recall', color: 'bg-pink-500/20' },
  { num: 7, label: 'UD7. ¡Ponte a prueba!', desc: 'Unidad Didáctica 7 · Repaso con Active Recall', color: 'bg-amber-500/20' },
];

const GBD_UNITS = [
  { num: 1, label: 'UD1. ¡Ponte a prueba!', desc: 'Unidad Didáctica 1 · Repaso con Active Recall', color: 'bg-emerald-500/20' },
  { num: 2, label: 'UD2. ¡Ponte a prueba!', desc: 'Unidad Didáctica 2 · Repaso con Active Recall', color: 'bg-cyan-500/20' },
  { num: 3, label: 'UD3. ¡Ponte a prueba!', desc: 'Unidad Didáctica 3 · Repaso con Active Recall', color: 'bg-blue-500/20' },
  { num: 4, label: 'UD4. ¡Ponte a prueba!', desc: 'Unidad Didáctica 4 · Repaso con Active Recall', color: 'bg-indigo-500/20' },
  { num: 5, label: 'UD5. ¡Ponte a prueba!', desc: 'Unidad Didáctica 5 · Repaso con Active Recall', color: 'bg-purple-500/20' },
  { num: 6, label: 'UD6. ¡Ponte a prueba!', desc: 'Unidad Didáctica 6 · Repaso con Active Recall', color: 'bg-pink-500/20' },
  { num: 7, label: 'UD7. ¡Ponte a prueba!', desc: 'Unidad Didáctica 7 · Repaso con Active Recall', color: 'bg-amber-500/20' },
  { num: 8, label: 'UD8. ¡Ponte a prueba!', desc: 'Unidad Didáctica 8 · Repaso con Active Recall', color: 'bg-teal-500/20' },
];

const OS_UNITS = [
  { num: 1, label: 'UD1. ¡Ponte a prueba!', desc: 'Unidad Didáctica 1 · Repaso con Active Recall', color: 'bg-emerald-500/20' },
  { num: 2, label: 'UD2. ¡Ponte a prueba!', desc: 'Unidad Didáctica 2 · Repaso con Active Recall', color: 'bg-cyan-500/20' },
  { num: 3, label: 'UD3. ¡Ponte a prueba!', desc: 'Unidad Didáctica 3 · Repaso con Active Recall', color: 'bg-blue-500/20' },
  { num: 4, label: 'UD4. ¡Ponte a prueba!', desc: 'Unidad Didáctica 4 · Repaso con Active Recall', color: 'bg-indigo-500/20' },
  { num: 5, label: 'UD5. ¡Ponte a prueba!', desc: 'Unidad Didáctica 5 · Repaso con Active Recall', color: 'bg-purple-500/20' },
  { num: 6, label: 'UD6. ¡Ponte a prueba!', desc: 'Unidad Didáctica 6 · Repaso con Active Recall', color: 'bg-pink-500/20' },
  { num: 7, label: 'UD7. ¡Ponte a prueba!', desc: 'Unidad Didáctica 7 · Repaso con Active Recall', color: 'bg-amber-500/20' },
  { num: 8, label: 'UD8. ¡Ponte a prueba!', desc: 'Unidad Didáctica 8 · Repaso con Active Recall', color: 'bg-teal-500/20' },
];

const HW_UNITS = [
  { num: 1, label: 'UD1. ¡Ponte a prueba!', desc: 'Unidad Didáctica 1 · Repaso con Active Recall', color: 'bg-emerald-500/20' },
  { num: 2, label: 'UD2. ¡Ponte a prueba!', desc: 'Unidad Didáctica 2 · Repaso con Active Recall', color: 'bg-cyan-500/20' },
  { num: 3, label: 'UD3. ¡Ponte a prueba!', desc: 'Unidad Didáctica 3 · Repaso con Active Recall', color: 'bg-blue-500/20' },
  { num: 4, label: 'UD4. ¡Ponte a prueba!', desc: 'Unidad Didáctica 4 · Repaso con Active Recall', color: 'bg-indigo-500/20' },
  { num: 5, label: 'UD5. ¡Ponte a prueba!', desc: 'Unidad Didáctica 5 · Repaso con Active Recall', color: 'bg-purple-500/20' },
];

const IAW_EVALUABLE_BLOCKS = [
  { id: 'ud1-ud2-ud3', label: 'UD1-UD2-UD3', description: 'Unidades Didácticas 1, 2 y 3', icon: <BookOpen className="w-5 h-5" />, color: 'bg-blue-500/20' },
  { id: 'ud4-ud5', label: 'UD4-UD5', description: 'Unidades Didácticas 4 y 5', icon: <FileText className="w-5 h-5" />, color: 'bg-purple-500/20' },
  { id: 'ud6-ud7', label: 'UD6-UD7', description: 'Unidades Didácticas 6 y 7', icon: <GraduationCap className="w-5 h-5" />, color: 'bg-teal-500/20' },
] as const;

const OS_EVALUABLE_BLOCKS = [
  { id: 'ud1-ud2-ud3', label: 'UD1-UD2-UD3', description: 'Unidades Didácticas 1, 2 y 3', icon: <BookOpen className="w-5 h-5" />, color: 'bg-blue-500/20' },
  { id: 'ud4-ud5-ud6', label: 'UD4-UD5-UD6', description: 'Unidades Didácticas 4, 5 y 6', icon: <FileText className="w-5 h-5" />, color: 'bg-purple-500/20' },
  { id: 'ud7-ud8', label: 'UD7-UD8', description: 'Unidades Didácticas 7 y 8', icon: <GraduationCap className="w-5 h-5" />, color: 'bg-teal-500/20' },
] as const;

export const AsirSubjectCard: React.FC<AsirSubjectCardProps> = ({
  exam,
  onStartExam,
}) => {
  // 'closed' | 'mode-select' | 'exam-submode' | 'gbd-nested' | 'gbd-ud456-nested' | 'gbd-smart-study' | 'gbd-ud7-nested' | 'gbd-ud8-nested' | 'hw-smart-study' | 'hw-ud1-nested' | 'hw-ud2-nested' | 'hw-ud3-nested' | 'hw-ud4-nested' | 'hw-ud5-nested' | 'iaw-smart-study' | 'iaw-ud6-nested' | 'os-smart-study' | 'os-ud1-nested' | 'os-ud2-nested'
  const [modalStep, setModalStep] = useState<'closed' | 'mode-select' | 'exam-submode' | 'gbd-nested' | 'gbd-ud456-nested' | 'gbd-ud78-nested' | 'gbd-final-nested' | 'iaw-final-nested' | 'iaw-ud123-nested' | 'iaw-ud45-nested' | 'hw-ud23-nested' | 'hw-ud45-nested' | 'hw-final-nested' | 'os-ud123-nested' | 'os-ud456-nested' | 'os-ud78-nested' | 'gbd-smart-study' | 'gbd-ud7-nested' | 'gbd-ud8-nested' | 'hw-smart-study' | 'hw-ud1-nested' | 'hw-ud2-nested' | 'hw-ud3-nested' | 'hw-ud4-nested' | 'hw-ud5-nested' | 'iaw-smart-study' | 'iaw-ud1-nested' | 'iaw-ud2-nested' | 'iaw-ud3-nested' | 'iaw-ud4-nested' | 'iaw-ud5-nested' | 'iaw-ud6-nested' | 'iaw-ud7-nested' | 'os-smart-study' | 'os-ud1-nested' | 'os-ud2-nested' | 'os-ud3-nested' | 'os-ud4-nested' | 'os-ud5-nested' | 'os-ud6-nested' | 'os-ud7-nested' | 'os-ud8-nested' | 'os-final-nested'>('closed');

  const isHardware = exam.id === 'asir-hardware';
  const isBasesDatos = exam.id === 'asir-bases-datos';
  const isAppWeb = exam.id === 'asir-aplicaciones-web';
  const isOperatingSystems = exam.id === 'asir-sistemas-operativos';

  // SVG Icon dispatcher matching the user's images
  const renderSubjectIcon = () => {
    if (exam.id === 'asir-hardware') {
      return (
        <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24 stroke-slate-300" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 18 L22 82 M22 28 L16 28 L16 80 L22 80" />
          <rect x="22" y="24" width="58" height="52" rx="3" strokeWidth="1.8" />
          <circle cx="56" cy="48" r="18" strokeWidth="1.8" />
          <circle cx="56" cy="48" r="4" fill="#c8f53c" stroke="#c8f53c" />
          <path d="M56 30 C56 36 52 42 56 44 M56 66 C56 60 60 54 56 52 M74 48 C68 48 62 44 60 48 M38 48 C44 48 50 52 52 48" />
          <rect x="28" y="32" width="8" height="10" rx="1" />
          <rect x="28" y="48" width="8" height="10" rx="1" />
          <rect x="39" y="60" width="6" height="6" rx="1" fill="#c8f53c" stroke="none" />
          <path d="M30 76 L30 84 M35 76 L35 84 M40 76 L40 84 M45 76 L45 84 M50 76 L50 84 M55 76 L55 84 M65 76 L65 84 M70 76 L70 84 M75 76 L75 84" />
        </svg>
      );
    }

    if (exam.id === 'asir-bases-datos') {
      return (
        <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24 stroke-slate-300" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="18" y="30" width="64" height="42" rx="3" strokeWidth="1.8" />
          <path d="M46 72 L44 80 L56 80 L54 72" />
          <path d="M36 80 L64 80" />
          <circle cx="50" cy="67" r="1.5" />
          <g transform="translate(18, -12)">
            <ellipse cx="32" cy="30" rx="14" ry="5" strokeWidth="1.8" />
            <path d="M18 30 L18 42 C18 45 24 47 32 47 C40 47 46 45 46 42 L46 30" strokeWidth="1.8" />
            <path d="M18 36 C18 39 24 41 32 41 C40 41 46 39 46 36" strokeWidth="1.8" />
          </g>
          <g transform="translate(2, 6)">
            <circle cx="32" cy="52" r="3" fill="#c8f53c" stroke="#c8f53c" />
            <circle cx="48" cy="52" r="3" fill="#c8f53c" stroke="#c8f53c" />
            <circle cx="64" cy="52" r="3" fill="#c8f53c" stroke="#c8f53c" />
            <path d="M35 52 L45 52 M51 52 L61 52 M48 42 L48 49" />
          </g>
        </svg>
      );
    }

    if (exam.id === 'asir-aplicaciones-web') {
      return (
        <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24 stroke-slate-300" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="16" width="36" height="66" rx="6" strokeWidth="1.8" />
          <circle cx="38" cy="22" r="1" />
          <line x1="30" y1="22" x2="35" y2="22" />
          <line x1="34" y1="76" x2="42" y2="76" />
          <rect x="62" y="24" width="18" height="52" rx="3" strokeWidth="1.8" />
          <rect x="56" y="36" width="30" height="30" rx="6" fill="#001779" strokeWidth="1.8" />
          <path d="M42 42 L28 42 M28 42 L33 37 M28 42 L33 47" strokeWidth="2" stroke="#c8f53c" />
          <path d="M28 58 L42 58 M42 58 L37 53 M42 58 L37 63" strokeWidth="2" stroke="#c8f53c" />
          <path d="M65 46 L65 56 M77 46 L77 56 M65 51 L77 51" stroke="#c8f53c" strokeWidth="2" />
          <path d="M32 30 L44 30 M32 34 L40 34" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24 stroke-slate-300" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="22" y="24" width="56" height="40" rx="4" strokeWidth="1.8" />
        <path d="M12 66 L88 66 C88 68 86 76 80 76 L20 76 C14 76 12 68 12 66 Z" strokeWidth="1.8" />
        <path d="M42 66 L58 66 L55 70 L45 70 Z" />
        <path d="M44 40 A8 8 0 1 0 56 40" strokeWidth="2" stroke="#c8f53c" />
        <line x1="50" y1="34" x2="50" y2="42" strokeWidth="2" stroke="#c8f53c" />
        <line x1="36" y1="52" x2="64" y2="52" strokeWidth="1.8" stroke="#c8f53c" />
      </svg>
    );
  };

  const titleParts = exam.title.split(' - ');
  const code = titleParts[0] || 'A1S2627ASIR';
  const name = titleParts[1] || exam.title;

  const closeModal = () => {
    sound.playClick();
    setModalStep('closed');
  };

  const handleSubModeSelect = (sub: ExamSubMode) => {
    sound.playClick();
    setModalStep('closed');

    // Filter questions by UD category, or use all for FINAL
    let filteredQuestions = exam.questions;
    if (sub !== 'final') {
      filteredQuestions = exam.questions.filter((q) => q.category === sub);
    }

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-${sub}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · ${
        sub === 'ud1' ? 'UD1' :
        sub === 'ud2' ? 'UD2' :
        sub === 'ud3' ? 'UD3' : 'FINAL'
      }`,
      questions: filteredQuestions.length > 0 ? filteredQuestions : exam.questions,
      timeLimitMinutes: sub === 'final' ? exam.timeLimitMinutes : Math.max(10, Math.ceil(filteredQuestions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleGbdFinalSelect = () => {
    sound.playClick();
    setModalStep('gbd-final-nested');
  };

  const handleGbdFinalTestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const questions = testNum === 1
      ? GBD_FINAL_EVALUABLE_QUESTIONS
      : GBD_FINAL_2_EVALUABLE_QUESTIONS;
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-final-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable FINAL ${testNum}`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleIawFinalSelect = () => {
    sound.playClick();
    setModalStep('iaw-final-nested');
  };

  const handleIawFinalTestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const questions = testNum === 1
      ? IAW_FINAL_EVALUABLE_QUESTIONS
      : IAW_FINAL_2_EVALUABLE_QUESTIONS;
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-final-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable FINAL ${testNum}`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleOsFinalSelect = () => {
    sound.playClick();
    setModalStep('os-final-nested');
  };

  const handleOsFinalTestSelect = (testNum: 1 | 2 | 3) => {
    sound.playClick();
    setModalStep('closed');

    const questions = testNum === 1
      ? OS_FINAL_EVALUABLE_QUESTIONS
      : testNum === 2
        ? OS_FINAL_2_EVALUABLE_QUESTIONS
        : OS_FINAL_3_EVALUABLE_QUESTIONS;
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-final-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable FINAL ${testNum}`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleGbdUd456TestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `gbd-ud456-test${testNum}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-ud456-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${testNum} (UD4-UD5-UD6)`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: filtered.length > 0 ? Math.max(10, Math.ceil(filtered.length * 1.5)) : exam.timeLimitMinutes,
    };

    onStartExam(subExam, 'exam');
  };

  const handleGbdTestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = testNum === 1 ? 'gbd-test1' : 'gbd-test2';
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${testNum} (UD1-UD2-UD3)`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: filtered.length > 0 ? Math.max(10, Math.ceil(filtered.length * 1.5)) : exam.timeLimitMinutes,
    };

    onStartExam(subExam, 'exam');
  };

  const handleGbdUd78TestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `gbd-ud78-test${testNum}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);
    const questions = testNum === 2
      ? GBD_UD78_EVALUABLE_TEST_2_QUESTIONS
      : filtered.length > 0 ? filtered : exam.questions;

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-ud78-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${testNum} (UD7-UD8)`,
      questions,
      timeLimitMinutes: testNum === 2 ? Math.max(10, Math.ceil(questions.length * 1.5)) : filtered.length > 0 ? Math.max(10, Math.ceil(filtered.length * 1.5)) : exam.timeLimitMinutes,
    };

    onStartExam(subExam, 'exam');
  };

  const handleHwUdSelect = (udNumber: number) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `ud${udNumber}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-hw-ud${udNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable UD${udNumber}`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: filtered.length > 0 ? Math.max(10, Math.ceil(filtered.length * 1.5)) : exam.timeLimitMinutes,
    };

    onStartExam(subExam, 'exam');
  };

  const handleHwUdGroupSelect = (udLabel: 'ud2-ud3' | 'ud4-ud5', label: string) => {
    sound.playClick();
    setModalStep(udLabel === 'ud2-ud3' ? 'hw-ud23-nested' : 'hw-ud45-nested');
  };

  const handleHwUdGroupTestSelect = (udLabel: 'ud2-ud3' | 'ud4-ud5', testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const questions = udLabel === 'ud2-ud3'
      ? (testNum === 1 ? HARDWARE_UD2_UD3_QUESTIONS : HARDWARE_UD23_EVALUABLE_TEST_2_QUESTIONS)
      : (testNum === 1 ? HARDWARE_UD4_UD5_QUESTIONS : HARDWARE_UD45_EVALUABLE_TEST_2_QUESTIONS);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-hw-${udLabel}-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${testNum} (${udLabel.toUpperCase()})`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleHwFinalSelect = () => {
    sound.playClick();
    setModalStep('hw-final-nested');
  };

  const handleHwFinalTestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const questions = testNum === 1
      ? HARDWARE_FINAL_1_EVALUABLE_QUESTIONS
      : HARDWARE_FINAL_2_EVALUABLE_QUESTIONS;
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-final-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable FINAL ${testNum}`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleIawEvaluableSelect = (block: typeof IAW_EVALUABLE_BLOCKS[number]['id']) => {
    sound.playClick();

    if (block === 'ud1-ud2-ud3') {
      setModalStep('iaw-ud123-nested');
      return;
    }
    if (block === 'ud4-ud5') {
      setModalStep('iaw-ud45-nested');
      return;
    }

    setModalStep('closed');

    const questionBanks = {
      'ud6-ud7': IAW_UD6_UD7_QUESTIONS,
    };
    const questions = questionBanks[block];
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-${block}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${block.toUpperCase()}`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleIawUd45TestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const questions = testNum === 1
      ? IAW_UD4_UD5_QUESTIONS
      : IAW_UD45_EVALUABLE_TEST_2_QUESTIONS;
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-ud4-ud5-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${testNum}`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleIawUd123TestSelect = (testNum: 1 | 2) => {
    sound.playClick();
    setModalStep('closed');

    const questions = testNum === 1
      ? IAW_UD1_UD2_UD3_QUESTIONS
      : IAW_UD123_EVALUABLE_TEST_2_QUESTIONS;
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-ud1-ud2-ud3-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${testNum}`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleOsEvaluableSelect = (block: typeof OS_EVALUABLE_BLOCKS[number]['id']) => {
    sound.playClick();
    if (block === 'ud1-ud2-ud3') {
      setModalStep('os-ud123-nested');
      return;
    }
    if (block === 'ud4-ud5-ud6') {
      setModalStep('os-ud456-nested');
      return;
    }
    setModalStep('os-ud78-nested');
  };

  const handleOsBlockTestSelect = (
    block: 'ud1-ud2-ud3' | 'ud4-ud5-ud6' | 'ud7-ud8',
    testNum: 1 | 2,
  ) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = testNum === 1
      ? {
          'ud1-ud2-ud3': OS_UD1_UD2_UD3_QUESTIONS,
          'ud4-ud5-ud6': OS_UD4_UD5_UD6_QUESTIONS,
          'ud7-ud8': OS_UD7_UD8_QUESTIONS,
        }
      : {
          'ud1-ud2-ud3': OS_UD123_EVALUABLE_TEST_2_QUESTIONS,
          'ud4-ud5-ud6': OS_UD456_EVALUABLE_TEST_2_QUESTIONS,
          'ud7-ud8': OS_UD78_EVALUABLE_TEST_2_QUESTIONS,
        };
    const questions = questionBanks[block];
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-${block}-test${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · Test Evaluable ${testNum} (${block.toUpperCase()})`,
      questions,
      timeLimitMinutes: Math.max(10, Math.ceil(questions.length * 1.5)),
    };

    onStartExam(subExam, 'exam');
  };

  const handleGbdSmartStudySelect = (udNumber: number) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `gbd-ud${udNumber}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud${udNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD${udNumber}. ¡Ponte a prueba!`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleGbdUd7TestSelect = (testNum: 1 | 2 | 3) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `gbd-ud7-test${testNum}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud7-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD7 - Ponte a prueba ${testNum}`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleGbdUd8TestSelect = (testNum: 1 | 2 | 3) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `gbd-ud8-test${testNum}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud8-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD8 - Ponte a prueba ${testNum}`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleHwSmartStudySelect = (udNumber: number) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `hw-ud${udNumber}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud${udNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD${udNumber}. ¡Ponte a prueba!`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleHwUd1TestSelect = (testNum: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: HARDWARE_UD1_PRACTICE_TEST_1_QUESTIONS,
      2: HARDWARE_UD1_PRACTICE_TEST_2_QUESTIONS,
      3: HARDWARE_UD1_PRACTICE_TEST_3_QUESTIONS,
      4: HARDWARE_UD1_PRACTICE_TEST_4_QUESTIONS,
      5: HARDWARE_UD1_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud1-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD1 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleHwUd2TestSelect = (testNum: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: HARDWARE_UD2_PRACTICE_TEST_1_QUESTIONS,
      2: HARDWARE_UD2_PRACTICE_TEST_2_QUESTIONS,
      3: HARDWARE_UD2_PRACTICE_TEST_3_QUESTIONS,
      4: HARDWARE_UD2_PRACTICE_TEST_4_QUESTIONS,
      5: HARDWARE_UD2_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud2-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD2 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleHwUd3TestSelect = (testNum: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: HARDWARE_UD3_PRACTICE_TEST_1_QUESTIONS,
      2: HARDWARE_UD3_PRACTICE_TEST_2_QUESTIONS,
      3: HARDWARE_UD3_PRACTICE_TEST_3_QUESTIONS,
      4: HARDWARE_UD3_PRACTICE_TEST_4_QUESTIONS,
      5: HARDWARE_UD3_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud3-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD3 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleHwUd4TestSelect = (testNum: 1 | 2 | 3 | 4 | 5 | 6) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: HARDWARE_UD4_PRACTICE_TEST_1_QUESTIONS,
      2: HARDWARE_UD4_PRACTICE_TEST_2_QUESTIONS,
      3: HARDWARE_UD4_PRACTICE_TEST_3_QUESTIONS,
      4: HARDWARE_UD4_PRACTICE_TEST_4_QUESTIONS,
      5: HARDWARE_UD4_PRACTICE_TEST_5_QUESTIONS,
      6: HARDWARE_UD4_PRACTICE_TEST_6_QUESTIONS,
    };

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud4-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD4 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleHwUd5TestSelect = (testNum: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: HARDWARE_UD5_PRACTICE_TEST_1_QUESTIONS,
      2: HARDWARE_UD5_PRACTICE_TEST_2_QUESTIONS,
      3: HARDWARE_UD5_PRACTICE_TEST_3_QUESTIONS,
      4: HARDWARE_UD5_PRACTICE_TEST_4_QUESTIONS,
      5: HARDWARE_UD5_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud5-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD5 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawSmartStudySelect = (udNumber: number) => {
    sound.playClick();
    setModalStep('closed');

    const categoryKey = `iaw-ud${udNumber}`;
    const filtered = exam.questions.filter((q) => q.category === categoryKey);

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud${udNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD${udNumber}. ¡Ponte a prueba!`,
      questions: filtered.length > 0 ? filtered : exam.questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawUd6TestSelect = (testNum: 1 | 2 | 3 | 4) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: IAW_UD6_PRACTICE_TEST_1_QUESTIONS,
      2: IAW_UD6_PRACTICE_TEST_2_QUESTIONS,
      3: IAW_UD6_PRACTICE_TEST_3_QUESTIONS,
      4: IAW_UD6_PRACTICE_TEST_4_QUESTIONS,
    };

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud6-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD6 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawUd5TestSelect = (testNum: 1 | 2 | 3 | 4) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: IAW_UD5_PRACTICE_TEST_1_QUESTIONS,
      2: IAW_UD5_PRACTICE_TEST_2_QUESTIONS,
      3: IAW_UD5_PRACTICE_TEST_3_QUESTIONS,
      4: IAW_UD5_PRACTICE_TEST_4_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud5-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD5 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawUd4TestSelect = (testNum: 1 | 2 | 3 | 4) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: IAW_UD4_PRACTICE_TEST_1_QUESTIONS,
      2: IAW_UD4_PRACTICE_TEST_2_QUESTIONS,
      3: IAW_UD4_PRACTICE_TEST_3_QUESTIONS,
      4: IAW_UD4_PRACTICE_TEST_4_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud4-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD4 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawUd1TestSelect = (testNum: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: IAW_UD1_PRACTICE_TEST_1_QUESTIONS,
      2: IAW_UD1_PRACTICE_TEST_2_QUESTIONS,
      3: IAW_UD1_PRACTICE_TEST_3_QUESTIONS,
      4: IAW_UD1_PRACTICE_TEST_4_QUESTIONS,
      5: IAW_UD1_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud1-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD1 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawUd2TestSelect = (testNum: 1 | 2 | 3 | 4) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: IAW_UD2_PRACTICE_TEST_1_QUESTIONS,
      2: IAW_UD2_PRACTICE_TEST_2_QUESTIONS,
      3: IAW_UD2_PRACTICE_TEST_3_QUESTIONS,
      4: IAW_UD2_PRACTICE_TEST_4_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud2-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD2 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawUd3TestSelect = (testNum: 1 | 2 | 3 | 4) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: IAW_UD3_PRACTICE_TEST_1_QUESTIONS,
      2: IAW_UD3_PRACTICE_TEST_2_QUESTIONS,
      3: IAW_UD3_PRACTICE_TEST_3_QUESTIONS,
      4: IAW_UD3_PRACTICE_TEST_4_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud3-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD3 - Ponte a prueba ${testNum}`,
      questions: questionBanks[testNum],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleIawUd7TestSelect = (testNum: 1 | 2 | 3 | 4) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: IAW_UD7_PRACTICE_TEST_1_QUESTIONS,
      2: IAW_UD7_PRACTICE_TEST_2_QUESTIONS,
      3: IAW_UD7_PRACTICE_TEST_3_QUESTIONS,
      4: IAW_UD7_PRACTICE_TEST_4_QUESTIONS,
    };
    const questions = questionBanks[testNum];
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud7-t${testNum}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD7 - Ponte a prueba ${testNum}`,
      questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsSmartStudySelect = (udNumber: number) => {
    if (udNumber === 1) {
      sound.playClick();
      setModalStep('os-ud1-nested');
      return;
    }
    if (udNumber === 2) {
      sound.playClick();
      setModalStep('os-ud2-nested');
      return;
    }
    if (udNumber === 3) {
      sound.playClick();
      setModalStep('os-ud3-nested');
      return;
    }
    if (udNumber === 4) {
      sound.playClick();
      setModalStep('os-ud4-nested');
      return;
    }
    if (udNumber === 5) {
      sound.playClick();
      setModalStep('os-ud5-nested');
      return;
    }
    if (udNumber === 6) {
      sound.playClick();
      setModalStep('os-ud6-nested');
      return;
    }
    if (udNumber === 7) {
      sound.playClick();
      setModalStep('os-ud7-nested');
      return;
    }
    if (udNumber === 8) {
      sound.playClick();
      setModalStep('os-ud8-nested');
      return;
    }

    sound.playClick();
    setModalStep('closed');

    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud${udNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD${udNumber}. ¡Ponte a prueba!`,
      questions: exam.questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd8TestSelect = (testNumber: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD8_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD8_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD8_PRACTICE_TEST_3_QUESTIONS,
      4: OS_UD8_PRACTICE_TEST_4_QUESTIONS,
      5: OS_UD8_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud8-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD8 - Ponte a prueba ${testNumber}`,
      questions: questionBanks[testNumber],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd6TestSelect = (testNumber: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD6_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD6_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD6_PRACTICE_TEST_3_QUESTIONS,
      4: OS_UD6_PRACTICE_TEST_4_QUESTIONS,
      5: OS_UD6_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud6-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD6 - Ponte a prueba ${testNumber}`,
      questions: questionBanks[testNumber],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd7TestSelect = (testNumber: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD7_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD7_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD7_PRACTICE_TEST_3_QUESTIONS,
      4: OS_UD7_PRACTICE_TEST_4_QUESTIONS,
      5: OS_UD7_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud7-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD7 - Ponte a prueba ${testNumber}`,
      questions: questionBanks[testNumber],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd4TestSelect = (testNumber: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD4_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD4_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD4_PRACTICE_TEST_3_QUESTIONS,
      4: OS_UD4_PRACTICE_TEST_4_QUESTIONS,
      5: OS_UD4_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud4-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD4 - Ponte a prueba ${testNumber}`,
      questions: questionBanks[testNumber],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd5TestSelect = (testNumber: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD5_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD5_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD5_PRACTICE_TEST_3_QUESTIONS,
      4: OS_UD5_PRACTICE_TEST_4_QUESTIONS,
      5: OS_UD5_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud5-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD5 - Ponte a prueba ${testNumber}`,
      questions: questionBanks[testNumber],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd3TestSelect = (testNumber: 1 | 2 | 3 | 4 | 5) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD3_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD3_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD3_PRACTICE_TEST_3_QUESTIONS,
      4: OS_UD3_PRACTICE_TEST_4_QUESTIONS,
      5: OS_UD3_PRACTICE_TEST_5_QUESTIONS,
    };
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud3-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD3 - Ponte a prueba ${testNumber}`,
      questions: questionBanks[testNumber],
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd2TestSelect = (testNumber: 1 | 2 | 3 | 4) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD2_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD2_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD2_PRACTICE_TEST_3_QUESTIONS,
      4: OS_UD2_PRACTICE_TEST_4_QUESTIONS,
    };
    const questions = questionBanks[testNumber];
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud2-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD2 - Ponte a prueba ${testNumber}`,
      questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  const handleOsUd1TestSelect = (testNumber: 1 | 2 | 3) => {
    sound.playClick();
    setModalStep('closed');

    const questionBanks = {
      1: OS_UD1_PRACTICE_TEST_1_QUESTIONS,
      2: OS_UD1_PRACTICE_TEST_2_QUESTIONS,
      3: OS_UD1_PRACTICE_TEST_3_QUESTIONS,
    };
    const questions = questionBanks[testNumber];
    const subExam: Exam = {
      ...exam,
      id: `${exam.id}-smart-ud1-t${testNumber}`,
      title: `${exam.title.split(' - ')[1] ?? exam.title} · UD1 - Ponte a prueba ${testNumber}`,
      questions,
      timeLimitMinutes: 0,
    };

    onStartExam(subExam, 'smart_study');
  };

  return (
    <>
      {/* Subject Card */}
      <div className="relative flex flex-col justify-between w-full min-h-[380px] p-6 rounded-3xl bg-[#001779] border border-blue-900/60 shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_15px_35px_rgba(0,23,121,0.5)]">
        <div>
          <span className="block text-xl sm:text-2xl font-black text-white tracking-tight leading-tight font-sans">
            {code} -
          </span>
          <span className="block text-xl sm:text-2xl font-black text-white tracking-tight leading-snug font-sans">
            {name}
          </span>
        </div>

        <div className="flex items-center justify-center my-6 py-2">
          {renderSubjectIcon()}
        </div>

        <div>
          <button
            onClick={() => {
              sound.playClick();
              setModalStep('mode-select');
            }}
            className="w-full py-3.5 px-6 rounded-full bg-[#c8f53c] hover:bg-[#bbf028] active:scale-95 text-[#001779] font-black text-base sm:text-lg tracking-wide text-center transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <span>Entrar</span>
          </button>
        </div>
      </div>

      {/* ── MODAL PASO 1: Selección de modo (Test Evaluable vs Ponte a prueba) ── */}
      {modalStep === 'mode-select' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">{exam.description}</p>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-200 mb-6 py-3 px-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#c8f53c]" />
                <span>{exam.questions.length} preguntas oficiales</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>{exam.timeLimitMinutes} min (3 fallos = -1 acierto)</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {/* Test Evaluable → abre submodal */}
              <button
                onClick={() => {
                  sound.playClick();
                  setModalStep('exam-submode');
                }}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Test Evaluable</h4>
                    <p className="text-xs opacity-80">Con cronómetro y penalización por error</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba → abre selector de UDs en Hardware, GBD o IAW, o inicia directamente */}
              <button
                onClick={() => {
                  sound.playClick();
                  if (isHardware) {
                    setModalStep('hw-smart-study');
                  } else if (isBasesDatos) {
                    setModalStep('gbd-smart-study');
                  } else if (isAppWeb) {
                    setModalStep('iaw-smart-study');
                  } else if (isOperatingSystems) {
                    setModalStep('os-smart-study');
                  } else {
                    setModalStep('closed');
                    onStartExam(exam, 'smart_study');
                  }
                }}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba</h4>
                    <p className="text-xs opacity-80">Corrección instantánea y explicación detallada</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO 2: Selección de bloques para Test Evaluable ── */}
      {modalStep === 'exam-submode' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('mode-select'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm text-slate-300 mt-2">
                Selecciona el test evaluable que quieres realizar:
              </p>
            </div>

            {/* Si es Gestión de bases de datos: mostrar opción UD1-UD2-UD3 y FINAL */}
            {isOperatingSystems ? (
              <div className="space-y-3">
                {OS_EVALUABLE_BLOCKS.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => handleOsEvaluableSelect(block.id)}
                    className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5 text-left">
                      <div className={`p-3 rounded-xl ${block.color} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                        {block.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base">Test Evaluable {block.label}</h4>
                        <p className="text-xs opacity-80">{block.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
                <button
                  onClick={handleOsFinalSelect}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-amber-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL</h4>
                      <p className="text-xs opacity-80">Examen completo · Todas las unidades</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            ) : isAppWeb ? (
              <div className="space-y-3">
                {IAW_EVALUABLE_BLOCKS.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => handleIawEvaluableSelect(block.id)}
                    className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5 text-left">
                      <div className={`p-3 rounded-xl ${block.color} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                        {block.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base">Test Evaluable {block.label}</h4>
                        <p className="text-xs opacity-80">{block.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
                <button
                  onClick={handleIawFinalSelect}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-amber-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL</h4>
                      <p className="text-xs opacity-80">Examen completo · Todas las unidades</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            ) : isBasesDatos ? (
              <div className="space-y-3">
                {/* Test Evaluable UD1-UD2-UD3 */}
                <button
                  onClick={() => {
                    sound.playClick();
                    setModalStep('gbd-nested');
                  }}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable UD1-UD2-UD3</h4>
                      <p className="text-xs opacity-80">Unidades Didácticas 1, 2 y 3 · 2 Tests evaluables</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>

                {/* Test Evaluable UD4-UD5-UD6 */}
                <button
                  onClick={() => {
                    sound.playClick();
                    setModalStep('gbd-ud456-nested');
                  }}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable UD4-UD5-UD6</h4>
                      <p className="text-xs opacity-80">Unidades Didácticas 4, 5 y 6 · 2 Tests evaluables</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>

                {/* Test Evaluable UD7-UD8 */}
                <button
                  onClick={() => {
                    sound.playClick();
                    setModalStep('gbd-ud78-nested');
                  }}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-teal-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable UD7-UD8</h4>
                      <p className="text-xs opacity-80">Unidades Didácticas 7 y 8 · 2 Tests evaluables</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>

                {/* Test Evaluable FINAL */}
                <button
                  onClick={handleGbdFinalSelect}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-amber-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL</h4>
                      <p className="text-xs opacity-80">Examen completo · Todas las unidades</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            ) : isHardware ? (
              <div className="space-y-3">
                {/* Test Evaluable UD1 */}
                <button
                  onClick={() => handleHwUdSelect(1)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable UD1</h4>
                      <p className="text-xs opacity-80">Unidad Didáctica 1 · Preguntas del primer bloque</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>

                {/* Test Evaluable UD2 y UD3 */}
                <button
                  onClick={() => handleHwUdGroupSelect('ud2-ud3', 'UD2 y UD3')}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable UD2 y UD3</h4>
                      <p className="text-xs opacity-80">Unidades Didácticas 2 y 3 · Preguntas del segundo y tercer bloque</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>

                {/* Test Evaluable UD4 y UD5 */}
                <button
                  onClick={() => handleHwUdGroupSelect('ud4-ud5', 'UD4 y UD5')}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable UD4 y UD5</h4>
                      <p className="text-xs opacity-80">Unidades Didácticas 4 y 5 · Preguntas del cuarto y quinto bloque</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>

                {/* Test Evaluable FINAL */}
                <button
                  onClick={handleHwFinalSelect}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-amber-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL</h4>
                      <p className="text-xs opacity-80">Examen completo · Todas las unidades</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            ) : (
              /* Para el resto de asignaturas: UD1, UD2, UD3, FINAL */
              <div className="space-y-3">
                {DEFAULT_SUB_MODES.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => handleSubModeSelect(sub.id)}
                    className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5 text-left">
                      <div className={`p-3 rounded-xl ${sub.color} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                        {sub.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base">{sub.label}</h4>
                        <p className="text-xs opacity-80">{sub.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── MODAL PASO 3 (IAW UD1-UD2-UD3): Test 1 y Test 2 ── */}
      {modalStep === 'iaw-ud123-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">Test Evaluable UD1-UD2-UD3</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              {([1, 2] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd123TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : testNum === 2 ? <GraduationCap className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable {testNum}</h4>
                      <p className="text-xs opacity-80">
                        {testNum === 1 ? 'Banco existente · UD1-UD2-UD3' : 'Nuevo banco · 20 preguntas'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO 3 (IAW UD4-UD5): Test 1 y Test 2 ── */}
      {modalStep === 'iaw-ud45-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">Test Evaluable UD4-UD5</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              {([1, 2] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd45TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : 'bg-purple-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable {testNum}</h4>
                      <p className="text-xs opacity-80">
                        {testNum === 1 ? 'Banco existente · UD4-UD5' : 'Nuevo banco · 20 preguntas'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO 3 (Hardware UD2-UD3 / UD4-UD5): Test 1 y Test 2 ── */}
      {(modalStep === 'hw-ud23-nested' || modalStep === 'hw-ud45-nested') && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Test Evaluable {modalStep === 'hw-ud23-nested' ? 'UD2 y UD3' : 'UD4 y UD5'}
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              {([1, 2] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleHwUdGroupTestSelect(modalStep === 'hw-ud23-nested' ? 'ud2-ud3' : 'ud4-ud5', testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-cyan-500/20' : 'bg-purple-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable {testNum}</h4>
                      <p className="text-xs opacity-80">Banco {testNum === 1 ? 'existente' : 'nuevo'} · 20 preguntas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO 3 (Específico para Bases de datos UD1-UD2-UD3): Test 1 y Test 2 ── */}
      {modalStep === 'gbd-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Test Evaluable UD1-UD2-UD3
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests evaluables deseas realizar:
              </p>
            </div>

            {/* Opciones: Test Evaluable 1 y Test Evaluable 2 */}
            <div className="space-y-3">
              {/* Test Evaluable 1 */}
              <button
                onClick={() => handleGbdTestSelect(1)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Test Evaluable 1</h4>
                    <p className="text-xs opacity-80">Primer examen evaluable · UD1, UD2 y UD3</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Test Evaluable 2 */}
              <button
                onClick={() => handleGbdTestSelect(2)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Test Evaluable 2</h4>
                    <p className="text-xs opacity-80">Segundo examen evaluable · UD1, UD2 y UD3</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Bases de datos UD4-UD5-UD6): Test 1 y Test 2 ── */}
      {modalStep === 'gbd-ud456-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Test Evaluable UD4-UD5-UD6
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests evaluables deseas realizar:
              </p>
            </div>

            {/* Opciones: Test Evaluable 1 y Test Evaluable 2 */}
            <div className="space-y-3">
              {/* Test Evaluable 1 */}
              <button
                onClick={() => handleGbdUd456TestSelect(1)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Test Evaluable 1</h4>
                    <p className="text-xs opacity-80">Primer examen evaluable · UD4, UD5 y UD6</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Test Evaluable 2 */}
              <button
                onClick={() => handleGbdUd456TestSelect(2)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Test Evaluable 2</h4>
                    <p className="text-xs opacity-80">Segundo examen evaluable · UD4, UD5 y UD6</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Bases de datos UD7-UD8): Test 1 y Test 2 ── */}
      {modalStep === 'gbd-ud78-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Test Evaluable UD7-UD8
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests evaluables deseas realizar:
              </p>
            </div>

            {/* Opciones: Test Evaluable 1 y Test Evaluable 2 */}
            <div className="space-y-3">
              {/* Test Evaluable 1 */}
              <button
                onClick={() => handleGbdUd78TestSelect(1)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Test Evaluable 1</h4>
                    <p className="text-xs opacity-80">Primer examen evaluable · UD7 y UD8</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Test Evaluable 2 */}
              <button
                onClick={() => handleGbdUd78TestSelect(2)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Test Evaluable 2</h4>
                    <p className="text-xs opacity-80">Segundo examen evaluable · UD7 y UD8</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      )}

      {modalStep === 'gbd-final-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">Test Evaluable FINAL</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests finales deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              {([1, 2] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleGbdFinalTestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : 'bg-purple-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL {testNum}</h4>
                      <p className="text-xs opacity-80">
                        {testNum === 1 ? 'Banco final existente · 30 preguntas' : 'Nuevo banco final · 30 preguntas'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'iaw-final-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">Test Evaluable FINAL</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los dos tests finales deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              {([1, 2] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawFinalTestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : 'bg-purple-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL {testNum}</h4>
                      <p className="text-xs opacity-80">
                        {testNum === 1 ? 'Banco final existente · 30 preguntas' : 'Nuevo banco final · 30 preguntas'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {(modalStep === 'os-ud123-nested' || modalStep === 'os-ud456-nested' || modalStep === 'os-ud78-nested') && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Test Evaluable {modalStep === 'os-ud123-nested' ? 'UD1-UD2-UD3' : modalStep === 'os-ud456-nested' ? 'UD4-UD5-UD6' : 'UD7-UD8'}
              </p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de los dos tests deseas realizar:</p>
            </div>

            <div className="space-y-3">
              {([1, 2] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleOsBlockTestSelect(
                    modalStep === 'os-ud123-nested' ? 'ud1-ud2-ud3' : modalStep === 'os-ud456-nested' ? 'ud4-ud5-ud6' : 'ud7-ud8',
                    testNum,
                  )}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : 'bg-purple-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable {testNum}</h4>
                      <p className="text-xs opacity-80">{testNum === 1 ? 'Banco existente' : 'Nuevo banco'} · 20 preguntas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'hw-final-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">Test Evaluable FINAL</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de los dos tests finales deseas realizar:</p>
            </div>

            <div className="space-y-3">
              {([1, 2] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleHwFinalTestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : 'bg-purple-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL {testNum}</h4>
                      <p className="text-xs opacity-80">{testNum === 1 ? 'Primer banco final · 30 preguntas' : 'Segundo banco final · 30 preguntas'}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-final-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('exam-submode'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">Test Evaluable FINAL</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de los tres tests finales deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              {([1, 2, 3] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleOsFinalTestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      {testNum === 1 ? <FileText className="w-5 h-5" /> : testNum === 2 ? <GraduationCap className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Test Evaluable FINAL {testNum}</h4>
                      <p className="text-xs opacity-80">
                        {testNum === 1 ? 'Banco final existente · 30 preguntas' : testNum === 2 ? 'Nuevo banco final · 30 preguntas' : 'Tercer banco final · 20 preguntas'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Gestión de bases de datos): UD1 a UD8 en Ponte a prueba ── */}
      {modalStep === 'gbd-smart-study' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-4 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('mode-select'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Ponte a prueba
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona la unidad didáctica que deseas repasar:
              </p>
            </div>

            {/* Opciones UD1 a UD8 con scroll */}
            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {GBD_UNITS.map((u) => (
                <button
                  key={u.num}
                  onClick={() => {
                    if (u.num === 7) {
                      sound.playClick();
                      setModalStep('gbd-ud7-nested');
                    } else if (u.num === 8) {
                      sound.playClick();
                      setModalStep('gbd-ud8-nested');
                    } else {
                      handleGbdSmartStudySelect(u.num);
                    }
                  }}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-2.5 rounded-xl ${u.color} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">{u.label}</h4>
                      <p className="text-xs opacity-80">{u.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Gestión de bases de datos UD7): Ponte a prueba 1, 2 y 3 ── */}
      {modalStep === 'gbd-ud7-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('gbd-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD7. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las tres pruebas deseas realizar:
              </p>
            </div>

            {/* Opciones: Ponte a prueba 1, 2 y 3 */}
            <div className="space-y-3">
              {/* Ponte a prueba 1 */}
              <button
                onClick={() => handleGbdUd7TestSelect(1)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 1</h4>
                    <p className="text-xs opacity-80">10 preguntas · Scripts, variables, cursores y triggers</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba 2 */}
              <button
                onClick={() => handleGbdUd7TestSelect(2)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 2</h4>
                    <p className="text-xs opacity-80">10 preguntas · Funciones, cursores y control de errores</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba 3 */}
              <button
                onClick={() => handleGbdUd7TestSelect(3)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 3</h4>
                    <p className="text-xs opacity-80">10 preguntas · Procedimientos, CASE, WHILE y llamadas</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Gestión de bases de datos UD8): Ponte a prueba 1, 2 y 3 ── */}
      {modalStep === 'gbd-ud8-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('gbd-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD8. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las tres pruebas deseas realizar:
              </p>
            </div>

            {/* Opciones: Ponte a prueba 1, 2 y 3 */}
            <div className="space-y-3">
              {/* Ponte a prueba 1 */}
              <button
                onClick={() => handleGbdUd8TestSelect(1)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 1</h4>
                    <p className="text-xs opacity-80">10 preguntas · Permisos, REVOKE/DENY, backups y roles</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba 2 */}
              <button
                onClick={() => handleGbdUd8TestSelect(2)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 2</h4>
                    <p className="text-xs opacity-80">10 preguntas · Cifrado, Bulk Insert, SSIS y mínimo privilegio</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba 3 */}
              <button
                onClick={() => handleGbdUd8TestSelect(3)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 3</h4>
                    <p className="text-xs opacity-80">10 preguntas · Copias diferenciales, desastres y autenticación</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Fundamentos de hardware): UD1 a UD5 en Ponte a prueba ── */}
      {modalStep === 'hw-smart-study' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-4 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('mode-select'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Ponte a prueba
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona la unidad didáctica que deseas repasar:
              </p>
            </div>

            {/* Opciones UD1 a UD5 con scroll */}
            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {HW_UNITS.map((u) => (
                <button
                  key={u.num}
                  onClick={() => {
                    if (u.num === 1) {
                      sound.playClick();
                      setModalStep('hw-ud1-nested');
                    } else if (u.num === 2) {
                      sound.playClick();
                      setModalStep('hw-ud2-nested');
                    } else if (u.num === 3) {
                      sound.playClick();
                      setModalStep('hw-ud3-nested');
                    } else if (u.num === 4) {
                      sound.playClick();
                      setModalStep('hw-ud4-nested');
                    } else if (u.num === 5) {
                      sound.playClick();
                      setModalStep('hw-ud5-nested');
                    } else {
                      handleHwSmartStudySelect(u.num);
                    }
                  }}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-2.5 rounded-xl ${u.color} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">{u.label}</h4>
                      <p className="text-xs opacity-80">{u.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Fundamentos de hardware UD1): Ponte a prueba 1-5 ── */}
      {modalStep === 'hw-ud1-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('hw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD1. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las cinco pruebas deseas realizar:
              </p>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleHwUd1TestSelect(testNum)}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-2.5 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Fundamentos de hardware UD2): Ponte a prueba 1-5 ── */}
      {modalStep === 'hw-ud2-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('hw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD2. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las cinco pruebas deseas realizar:
              </p>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleHwUd2TestSelect(testNum)}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-2.5 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Fundamentos de hardware UD3): Ponte a prueba 1-5 ── */}
      {modalStep === 'hw-ud3-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('hw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD3. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las cinco pruebas deseas realizar:
              </p>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleHwUd3TestSelect(testNum)}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-2.5 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Fundamentos de hardware UD4): Ponte a prueba 1-6 ── */}
      {modalStep === 'hw-ud4-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('hw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD4. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las seis pruebas deseas realizar:
              </p>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {([1, 2, 3, 4, 5, 6] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleHwUd4TestSelect(testNum)}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-2.5 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO (Específico para Fundamentos de hardware UD5): Ponte a prueba 1-5 ── */}
      {modalStep === 'hw-ud5-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('hw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD5. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las cinco pruebas deseas realizar:
              </p>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleHwUd5TestSelect(testNum)}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-2.5 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO 4 (Específico para Implantación de aplicaciones web): UD1 a UD7 en Ponte a prueba ── */}
      {modalStep === 'iaw-smart-study' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-4 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('mode-select'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                Ponte a prueba
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona la unidad didáctica que deseas repasar:
              </p>
            </div>

            {/* Opciones UD1 a UD7 con scroll */}
            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {IAW_UNITS.map((u) => (
                <button
                  key={u.num}
                  onClick={() => {
                    if (u.num === 1) {
                      sound.playClick();
                      setModalStep('iaw-ud1-nested');
                    } else if (u.num === 2) {
                      sound.playClick();
                      setModalStep('iaw-ud2-nested');
                    } else if (u.num === 3) {
                      sound.playClick();
                      setModalStep('iaw-ud3-nested');
                    } else if (u.num === 4) {
                      sound.playClick();
                      setModalStep('iaw-ud4-nested');
                    } else if (u.num === 5) {
                      sound.playClick();
                      setModalStep('iaw-ud5-nested');
                    } else if (u.num === 6) {
                      sound.playClick();
                      setModalStep('iaw-ud6-nested');
                    } else if (u.num === 7) {
                      sound.playClick();
                      setModalStep('iaw-ud7-nested');
                    } else {
                      handleIawSmartStudySelect(u.num);
                    }
                  }}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-2.5 rounded-xl ${u.color} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">{u.label}</h4>
                      <p className="text-xs opacity-80">{u.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'iaw-ud5-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('iaw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD5. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cuatro pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd5TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-cyan-500/20' : testNum === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Implantación de aplicaciones web</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'iaw-ud1-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('iaw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD1. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cinco pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd1TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-cyan-500/20' : testNum === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Implantación de aplicaciones web</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'iaw-ud2-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('iaw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD2. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cuatro pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd2TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-cyan-500/20' : testNum === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Implantación de aplicaciones web</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'iaw-ud3-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('iaw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD3. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cuatro pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd3TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-cyan-500/20' : testNum === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Implantación de aplicaciones web</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'iaw-ud4-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('iaw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD4. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cuatro pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd4TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-cyan-500/20' : testNum === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Implantación de aplicaciones web</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL PASO 5 (Específico para Implantación de aplicaciones web UD6): Ponte a prueba 1, 2 y 3 ── */}
      {modalStep === 'iaw-ud6-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabecera */}
            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('iaw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">
                UD6. ¡Ponte a prueba!
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las cuatro pruebas deseas realizar:
              </p>
            </div>

            {/* Opciones: Ponte a prueba 1, 2 y 3 */}
            <div className="space-y-3 overflow-y-auto pr-1.5">
              {/* Ponte a prueba 1 */}
              <button
                onClick={() => handleIawUd6TestSelect(1)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 1</h4>
                    <p className="text-xs opacity-80">10 preguntas · Sesiones, errores, seguridad y acceso a datos</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba 2 */}
              <button
                onClick={() => handleIawUd6TestSelect(2)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 2</h4>
                    <p className="text-xs opacity-80">10 preguntas · PHP, consultas MySQL y creación de bases de datos</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba 3 */}
              <button
                onClick={() => handleIawUd6TestSelect(3)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 3</h4>
                    <p className="text-xs opacity-80">10 preguntas · Validación, seguridad y acceso a datos</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {/* Ponte a prueba 4 */}
              <button
                onClick={() => handleIawUd6TestSelect(4)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-teal-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 4</h4>
                    <p className="text-xs opacity-80">10 preguntas · Rendimiento, MySQLi y seguridad</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      )}

      {modalStep === 'iaw-ud7-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('iaw-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD7. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cuatro pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4] as const).map((testNum) => (
                <button
                  key={testNum}
                  onClick={() => handleIawUd7TestSelect(testNum)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNum === 1 ? 'bg-blue-500/20' : testNum === 2 ? 'bg-cyan-500/20' : testNum === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNum}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Implantación de aplicaciones web</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-smart-study' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('mode-select'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">Ponte a prueba</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona la unidad didáctica que deseas repasar:
              </p>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1.5">
              {OS_UNITS.map((unit) => (
                <button
                  key={unit.num}
                  onClick={() => handleOsSmartStudySelect(unit.num)}
                  className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-2.5 rounded-xl ${unit.color} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">{unit.label}</h4>
                      <p className="text-xs opacity-80">{unit.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud8-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD8. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cinco pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd8TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNumber === 1 ? 'bg-blue-500/20' : testNumber === 2 ? 'bg-cyan-500/20' : testNumber === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud7-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD7. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cinco pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd7TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNumber === 1 ? 'bg-blue-500/20' : testNumber === 2 ? 'bg-cyan-500/20' : testNumber === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud6-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD6. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cinco pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd6TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNumber === 1 ? 'bg-blue-500/20' : testNumber === 2 ? 'bg-cyan-500/20' : testNumber === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud5-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD5. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cinco pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd5TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNumber === 1 ? 'bg-blue-500/20' : testNumber === 2 ? 'bg-cyan-500/20' : testNumber === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud4-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD4. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cinco pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd4TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNumber === 1 ? 'bg-blue-500/20' : testNumber === 2 ? 'bg-cyan-500/20' : testNumber === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud3-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 flex-shrink-0">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD3. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">Selecciona cuál de las cinco pruebas deseas realizar:</p>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1.5">
              {([1, 2, 3, 4, 5] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd3TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`p-3 rounded-xl ${testNumber === 1 ? 'bg-blue-500/20' : testNumber === 2 ? 'bg-cyan-500/20' : testNumber === 3 ? 'bg-purple-500/20' : 'bg-teal-500/20'} group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors`}>
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud1-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD1. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las tres pruebas deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handleOsUd1TestSelect(1)}
                className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Ponte a prueba 1</h4>
                    <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>

              {([2, 3] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd1TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalStep === 'os-ud2-nested' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#071355] border-2 border-[#c8f53c]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <button
                onClick={() => { sound.playClick(); setModalStep('os-smart-study'); }}
                className="text-xs text-[#c8f53c] hover:underline mb-2 flex items-center gap-1 opacity-80 hover:opacity-100"
              >
                ← Volver
              </button>
              <span className="text-xs font-black uppercase tracking-wider text-[#c8f53c]">{code}</span>
              <h3 className="text-2xl font-black text-white leading-tight mt-1">{name}</h3>
              <p className="text-sm font-bold text-[#c8f53c] mt-1">UD2. ¡Ponte a prueba!</p>
              <p className="text-xs text-slate-300 mt-1">
                Selecciona cuál de las cuatro pruebas deseas realizar:
              </p>
            </div>

            <div className="space-y-3">
              {([1, 2, 3, 4] as const).map((testNumber) => (
                <button
                  key={testNumber}
                  onClick={() => handleOsUd2TestSelect(testNumber)}
                  className="w-full p-4 rounded-2xl bg-white/10 hover:bg-[#c8f53c] text-white hover:text-[#001779] border border-white/10 hover:border-transparent transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 text-left">
                    <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-[#001779]/20 text-[#c8f53c] group-hover:text-[#001779] transition-colors">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">Ponte a prueba {testNumber}</h4>
                      <p className="text-xs opacity-80">10 preguntas · Sistemas operativos</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
