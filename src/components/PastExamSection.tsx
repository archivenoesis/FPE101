import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ESSAY_PROMPTS } from '../data/essaysGlossary';
import {
  CrosswordClue,
  MIDTERM_ENUMERATIONS,
  MIDTERM_IDENTIFICATIONS,
  MIDTERM_MATCHING_ITEMS,
  MIDTERM_MATCHING_TERMS,
  MIDTERM_MCQ_IDS,
  MOD2_CROSSWORD_CLUES,
  MOD2_CROSSWORD_COLS,
  MOD2_CROSSWORD_ROWS,
  MOD2_QUIZ_BONUS_ID,
  MOD2_QUIZ_ESSAY_IDS,
  PastExamEnumerationSlotGroup,
} from '../data/pastExams';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { QuizQuestion } from '../types/study';

const PAST_EXAM_STORAGE_KEY = 'fpe101_past_exam_workspace_v1';

type ExamPaperId = 'midterm' | 'mod2-quiz';
type MidtermPartFilter = 'all' | 'mcq' | 'enum' | 'id' | 'matching';
type Mod2QuizPartFilter = 'all' | 'crossword' | 'essays' | 'bonus';

interface SavedPastExamState {
  activePaper: ExamPaperId;
  enumInputs: Record<string, string[]>;
  enumChecked: Record<string, boolean>;
  matchingSelections: Record<number, string>;
  matchingChecked: boolean;
  crosswordGrid: Record<string, string>;
  crosswordChecked: boolean;
  essayDrafts: Record<string, string>;
}

const DEFAULT_PAST_EXAM_STATE: SavedPastExamState = {
  activePaper: 'midterm',
  enumInputs: {},
  enumChecked: {},
  matchingSelections: {},
  matchingChecked: false,
  crosswordGrid: {},
  crosswordChecked: false,
  essayDrafts: {},
};

function loadSavedState(): SavedPastExamState {
  try {
    const raw = localStorage.getItem(PAST_EXAM_STORAGE_KEY);
    if (!raw) return DEFAULT_PAST_EXAM_STATE;
    const parsed = JSON.parse(raw) as Partial<SavedPastExamState>;
    return {
      activePaper: parsed.activePaper === 'mod2-quiz' ? 'mod2-quiz' : 'midterm',
      enumInputs: parsed.enumInputs && typeof parsed.enumInputs === 'object' ? parsed.enumInputs : {},
      enumChecked: parsed.enumChecked && typeof parsed.enumChecked === 'object' ? parsed.enumChecked : {},
      matchingSelections:
        parsed.matchingSelections && typeof parsed.matchingSelections === 'object'
          ? parsed.matchingSelections
          : {},
      matchingChecked: Boolean(parsed.matchingChecked),
      crosswordGrid:
        parsed.crosswordGrid && typeof parsed.crosswordGrid === 'object' ? parsed.crosswordGrid : {},
      crosswordChecked: Boolean(parsed.crosswordChecked),
      essayDrafts:
        parsed.essayDrafts && typeof parsed.essayDrafts === 'object' ? parsed.essayDrafts : {},
    };
  } catch {
    return DEFAULT_PAST_EXAM_STATE;
  }
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[–—-]/g, ' ')
    .replace(/[.,/#!$%^*;:{}=_`~()'’"“”]/g, '')
    .replace(/\s+/g, ' ');
}

function gradeEnumerationGroup(
  group: PastExamEnumerationSlotGroup,
  values: string[]
): { slotMatchedBucket: (string | null)[]; score: number } {
  const usedBuckets = new Set<string>();
  const slotMatchedBucket: (string | null)[] = Array(group.requiredCount).fill(null);

  for (let i = 0; i < group.requiredCount; i++) {
    const norm = normalizeText(values[i] || '');
    if (!norm) continue;

    for (const bucket of group.buckets) {
      if (usedBuckets.has(bucket.id)) continue;
      const isMatch = bucket.aliases.some((alias) => {
        const na = normalizeText(alias);
        return norm === na || (na.length >= 4 && norm.includes(na)) || (norm.length >= 5 && na.includes(norm));
      });
      if (isMatch) {
        usedBuckets.add(bucket.id);
        slotMatchedBucket[i] = bucket.canonical;
        break;
      }
    }
  }

  return {
    slotMatchedBucket,
    score: usedBuckets.size,
  };
}

interface CrosswordCellMeta {
  row: number;
  col: number;
  expected: string;
  number?: number;
  clueIds: string[];
}

function buildCrosswordMatrix() {
  const matrix: (CrosswordCellMeta | null)[][] = Array.from(
    { length: MOD2_CROSSWORD_ROWS },
    () => Array(MOD2_CROSSWORD_COLS).fill(null)
  );

  for (const clue of MOD2_CROSSWORD_CLUES) {
    for (let i = 0; i < clue.answer.length; i++) {
      const r = clue.direction === 'across' ? clue.row : clue.row + i;
      const c = clue.direction === 'across' ? clue.col + i : clue.col;
      const ch = clue.answer[i].toUpperCase();
      const existing = matrix[r][c];
      if (existing) {
        if (!existing.clueIds.includes(clue.id)) {
          existing.clueIds.push(clue.id);
        }
        if (i === 0 && existing.number === undefined) {
          existing.number = clue.number;
        }
      } else {
        matrix[r][c] = {
          row: r,
          col: c,
          expected: ch,
          number: i === 0 ? clue.number : undefined,
          clueIds: [clue.id],
        };
      }
    }
  }
  return matrix;
}

const CROSSWORD_MATRIX = buildCrosswordMatrix();

function getClueCells(clue: CrosswordClue): { row: number; col: number; key: string }[] {
  return Array.from({ length: clue.answer.length }, (_, i) => {
    const row = clue.direction === 'across' ? clue.row : clue.row + i;
    const col = clue.direction === 'across' ? clue.col + i : clue.col;
    return { row, col, key: `${row}-${col}` };
  });
}

interface PastExamSectionProps {
  quizAnswers: Record<string, { isCorrect: boolean; userAnswer: string }>;
  onRecordAnswer: (questionId: string, isCorrect: boolean, userAnswer: string) => void;
  onJumpToLesson: (lessonId: string) => void;
}

export const PastExamSection: React.FC<PastExamSectionProps> = ({
  quizAnswers,
  onRecordAnswer,
  onJumpToLesson,
}) => {
  const [savedState, setSavedState] = useState<SavedPastExamState>(loadSavedState);
  const [midtermPart, setMidtermPart] = useState<MidtermPartFilter>('all');
  const [mod2Part, setMod2Part] = useState<Mod2QuizPartFilter>('all');

  // Transient UI states
  const [idInputs, setIdInputs] = useState<Record<string, string>>({});
  const [revealedMcqs, setRevealedMcqs] = useState<Record<string, boolean>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [revealedEnumKeys, setRevealedEnumKeys] = useState<Record<string, boolean>>({});
  const [revealedMatching, setRevealedMatching] = useState<boolean>(false);
  const [activeMatchingRow, setActiveMatchingRow] = useState<number | null>(1);

  // Crossword active state
  const [activeClueId, setActiveClueId] = useState<string>('cw-3a');
  const [focusedCellKey, setFocusedCellKey] = useState<string>('2-2');
  const [revealedEssays, setRevealedEssays] = useState<Record<string, boolean>>({});
  const cellRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    try {
      localStorage.setItem(PAST_EXAM_STORAGE_KEY, JSON.stringify(savedState));
    } catch {
      // ignore storage errors
    }
  }, [savedState]);

  const questionMap = useMemo(() => {
    const map = new Map<string, QuizQuestion>();
    for (const q of QUIZ_QUESTIONS) {
      map.set(q.id, q);
    }
    return map;
  }, []);

  const midtermMcqs = useMemo(
    () =>
      MIDTERM_MCQ_IDS.map((id) => questionMap.get(id)).filter(
        (q): q is QuizQuestion => Boolean(q)
      ),
    [questionMap]
  );

  const mod2Essays = useMemo(
    () =>
      MOD2_QUIZ_ESSAY_IDS.map((id) => ESSAY_PROMPTS.find((e) => e.id === id)).filter(
        (e): e is NonNullable<typeof e> => Boolean(e)
      ),
    []
  );

  const bonusQuestion = questionMap.get(MOD2_QUIZ_BONUS_ID);

  // Live Score Tallies
  const midtermScoreStats = useMemo(() => {
    let mcqCorrect = 0;
    for (const q of midtermMcqs) {
      if (quizAnswers[q.id]?.isCorrect) mcqCorrect++;
    }

    let enumScore = 0;
    const enumTotal = MIDTERM_ENUMERATIONS.reduce((acc, g) => acc + g.requiredCount, 0);
    for (const g of MIDTERM_ENUMERATIONS) {
      if (savedState.enumChecked[g.id]) {
        const vals = savedState.enumInputs[g.id] || [];
        enumScore += gradeEnumerationGroup(g, vals).score;
      }
    }

    let idCorrect = 0;
    for (const item of MIDTERM_IDENTIFICATIONS) {
      if (quizAnswers[item.questionId]?.isCorrect) idCorrect++;
    }

    let matchingCorrect = 0;
    if (savedState.matchingChecked) {
      for (const m of MIDTERM_MATCHING_ITEMS) {
        if (savedState.matchingSelections[m.number] === m.correctLetter) {
          matchingCorrect++;
        }
      }
    }

    return {
      mcqCorrect,
      mcqTotal: midtermMcqs.length,
      enumScore,
      enumTotal,
      idCorrect,
      idTotal: MIDTERM_IDENTIFICATIONS.length,
      matchingCorrect,
      matchingTotal: MIDTERM_MATCHING_ITEMS.length,
      totalCorrect: mcqCorrect + enumScore + idCorrect + matchingCorrect,
      grandTotal: midtermMcqs.length + enumTotal + MIDTERM_IDENTIFICATIONS.length + MIDTERM_MATCHING_ITEMS.length,
    };
  }, [midtermMcqs, quizAnswers, savedState]);

  const crosswordStats = useMemo(() => {
    let totalSquares = 0;
    let filledSquares = 0;
    let correctSquares = 0;
    for (let r = 0; r < MOD2_CROSSWORD_ROWS; r++) {
      for (let c = 0; c < MOD2_CROSSWORD_COLS; c++) {
        const cell = CROSSWORD_MATRIX[r][c];
        if (!cell) continue;
        totalSquares++;
        const key = `${r}-${c}`;
        const val = (savedState.crosswordGrid[key] || '').toUpperCase();
        if (val) filledSquares++;
        if (val === cell.expected) correctSquares++;
      }
    }

    let solvedWords = 0;
    for (const clue of MOD2_CROSSWORD_CLUES) {
      const cells = getClueCells(clue);
      const isSolved = cells.every(
        (cell, idx) =>
          (savedState.crosswordGrid[cell.key] || '').toUpperCase() === clue.answer[idx]
      );
      if (isSolved) solvedWords++;
    }

    return {
      totalSquares,
      filledSquares,
      correctSquares,
      solvedWords,
      totalWords: MOD2_CROSSWORD_CLUES.length,
    };
  }, [savedState.crosswordGrid]);

  const activeClue = useMemo(
    () => MOD2_CROSSWORD_CLUES.find((c) => c.id === activeClueId) || MOD2_CROSSWORD_CLUES[0],
    [activeClueId]
  );

  const activeClueCellKeys = useMemo(() => {
    return new Set(getClueCells(activeClue).map((c) => c.key));
  }, [activeClue]);

  // Handlers
  const handleSelectPaper = (paper: ExamPaperId) => {
    setSavedState((prev) => ({ ...prev, activePaper: paper }));
  };

  const handleMcqOptionClick = (q: QuizQuestion, idx: number) => {
    if (quizAnswers[q.id]) return;
    const isCorrect = idx === q.correctIndex;
    const label = q.options ? q.options[idx] : String(idx);
    onRecordAnswer(q.id, isCorrect, label);
    setRevealedMcqs((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleEnumSlotChange = (groupId: string, slotIdx: number, val: string, maxSlots: number) => {
    setSavedState((prev) => {
      if (prev.enumChecked[groupId]) return prev;
      const current = [...(prev.enumInputs[groupId] || Array(maxSlots).fill(''))];
      while (current.length < maxSlots) current.push('');
      current[slotIdx] = val;
      return {
        ...prev,
        enumInputs: { ...prev.enumInputs, [groupId]: current },
      };
    });
  };

  const handleCheckEnumGroup = (groupId: string) => {
    setSavedState((prev) => ({
      ...prev,
      enumChecked: { ...prev.enumChecked, [groupId]: true },
    }));
  };

  const handleResetEnumGroup = (groupId: string) => {
    setSavedState((prev) => {
      if (prev.enumChecked[groupId]) return prev;
      const nextInputs = { ...prev.enumInputs };
      delete nextInputs[groupId];
      return {
        ...prev,
        enumInputs: nextInputs,
      };
    });
    setRevealedEnumKeys((prev) => ({ ...prev, [groupId]: false }));
  };

  const handleDirectCheck = (
    questionId: string,
    acceptedAnswers: string[],
    rawInput: string
  ) => {
    if (quizAnswers[questionId]) return;
    if (!rawInput.trim()) return;
    const norm = normalizeText(rawInput);
    const isCorrect = acceptedAnswers.some((ans) => {
      const na = normalizeText(ans);
      return norm === na || (na.length >= 5 && norm.includes(na));
    });
    onRecordAnswer(questionId, isCorrect, rawInput.trim());
    setRevealedIds((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleSelectMatching = (itemNumber: number, letter: string) => {
    setSavedState((prev) => {
      if (prev.matchingChecked) return prev;
      return {
        ...prev,
        matchingSelections: {
          ...prev.matchingSelections,
          [itemNumber]: letter,
        },
      };
    });
  };

  const handleFocusCell = (row: number, col: number, preferDirectionToggle = false) => {
    const cell = CROSSWORD_MATRIX[row]?.[col];
    if (!cell) return;
    const key = `${row}-${col}`;

    if (preferDirectionToggle && focusedCellKey === key && cell.clueIds.length > 1) {
      const altId = cell.clueIds.find((id) => id !== activeClueId);
      if (altId) setActiveClueId(altId);
    } else if (!cell.clueIds.includes(activeClueId)) {
      setActiveClueId(cell.clueIds[0]);
    }

    setFocusedCellKey(key);
    requestAnimationFrame(() => {
      cellRefs.current[key]?.focus();
    });
  };

  const handleSelectClueFromList = (clue: CrosswordClue) => {
    setActiveClueId(clue.id);
    const cells = getClueCells(clue);
    const firstEmpty = cells.find((c) => !(savedState.crosswordGrid[c.key] || '').trim());
    const target = firstEmpty || cells[0];
    setFocusedCellKey(target.key);
    requestAnimationFrame(() => {
      cellRefs.current[target.key]?.focus();
    });
  };

  const handleCellInput = (row: number, col: number, rawVal: string) => {
    const cleaned = rawVal.replace(/[^a-zA-Z]/g, '').slice(-1).toUpperCase();
    const key = `${row}-${col}`;

    setSavedState((prev) => ({
      ...prev,
      crosswordGrid: {
        ...prev.crosswordGrid,
        [key]: cleaned,
      },
    }));

    if (cleaned) {
      const cells = getClueCells(activeClue);
      const currIdx = cells.findIndex((c) => c.key === key);
      if (currIdx >= 0 && currIdx < cells.length - 1) {
        const nextCell = cells[currIdx + 1];
        setFocusedCellKey(nextCell.key);
        requestAnimationFrame(() => {
          cellRefs.current[nextCell.key]?.focus();
        });
      }
    }
  };

  const handleCellKeyDown = (
    row: number,
    col: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const key = `${row}-${col}`;
    if (e.key === 'Backspace') {
      const existing = savedState.crosswordGrid[key] || '';
      if (existing) {
        e.preventDefault();
        setSavedState((prev) => ({
          ...prev,
          crosswordGrid: { ...prev.crosswordGrid, [key]: '' },
        }));
      } else {
        const cells = getClueCells(activeClue);
        const currIdx = cells.findIndex((c) => c.key === key);
        if (currIdx > 0) {
          e.preventDefault();
          const prevCell = cells[currIdx - 1];
          setSavedState((prev) => ({
            ...prev,
            crosswordGrid: { ...prev.crosswordGrid, [prevCell.key]: '' },
          }));
          setFocusedCellKey(prevCell.key);
          requestAnimationFrame(() => {
            cellRefs.current[prevCell.key]?.focus();
          });
        }
      }
      return;
    }

    const deltas: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };

    const delta = deltas[e.key];
    if (delta) {
      e.preventDefault();
      let nr = row + delta[0];
      let nc = col + delta[1];
      while (
        nr >= 0 &&
        nr < MOD2_CROSSWORD_ROWS &&
        nc >= 0 &&
        nc < MOD2_CROSSWORD_COLS
      ) {
        if (CROSSWORD_MATRIX[nr][nc]) {
          handleFocusCell(nr, nc, false);
          break;
        }
        nr += delta[0];
        nc += delta[1];
      }
    }
  };

  const handleRevealActiveWord = () => {
    const updates: Record<string, string> = {};
    const cells = getClueCells(activeClue);
    cells.forEach((cell, idx) => {
      updates[cell.key] = activeClue.answer[idx];
    });
    setSavedState((prev) => ({
      ...prev,
      crosswordGrid: { ...prev.crosswordGrid, ...updates },
    }));
  };

  const handleRevealEntireCrossword = () => {
    const updates: Record<string, string> = {};
    for (let r = 0; r < MOD2_CROSSWORD_ROWS; r++) {
      for (let c = 0; c < MOD2_CROSSWORD_COLS; c++) {
        const cell = CROSSWORD_MATRIX[r][c];
        if (cell) updates[`${r}-${c}`] = cell.expected;
      }
    }
    setSavedState((prev) => ({
      ...prev,
      crosswordGrid: updates,
      crosswordChecked: true,
    }));
  };

  const handleClearCrossword = () => {
    setSavedState((prev) => ({
      ...prev,
      crosswordGrid: {},
      crosswordChecked: false,
    }));
  };

  const acrossClues = useMemo(
    () => MOD2_CROSSWORD_CLUES.filter((c) => c.direction === 'across'),
    []
  );
  const downClues = useMemo(
    () => MOD2_CROSSWORD_CLUES.filter((c) => c.direction === 'down'),
    []
  );

  const isWordSolved = (clue: CrosswordClue) => {
    const cells = getClueCells(clue);
    return cells.every(
      (cell, idx) =>
        (savedState.crosswordGrid[cell.key] || '').toUpperCase() === clue.answer[idx]
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Paper Switcher + Exam Header */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-indigo-700 dark:text-indigo-400">
              Interactive Past Exam Section · Verified Official Answer Keys
            </div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
              {savedState.activePaper === 'midterm'
                ? 'FPE 101 Midterm Examination (Section B4-4)'
                : 'FPE Module 2 Quiz — World Religions & Peace'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {savedState.activePaper === 'midterm'
                ? 'Complete replica with Part I Multiple Choice, Part II Enumeration, Part III Identification, and Part IV Matching Type.'
                : 'Complete replica with the interactive 15-word Crossword Puzzle, Part II Essay prompts, and Bonus Question.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 self-start">
            <button
              type="button"
              onClick={() => handleSelectPaper('midterm')}
              className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                savedState.activePaper === 'midterm'
                  ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              1. Midterm Exam (4 Parts)
            </button>
            <button
              type="button"
              onClick={() => handleSelectPaper('mod2-quiz')}
              className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                savedState.activePaper === 'mod2-quiz'
                  ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              2. Module 2 Quiz (Crossword + Essays)
            </button>
          </div>
        </div>

        {/* Sub-section navigation & live score strip */}
        {savedState.activePaper === 'midterm' ? (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar max-w-full">
              {(
                [
                  { id: 'all', label: 'All 4 Parts' },
                  { id: 'mcq', label: 'I. Multiple Choice (20)' },
                  { id: 'enum', label: 'II. Enumeration (4)' },
                  { id: 'id', label: 'III. Identification (15)' },
                  { id: 'matching', label: 'IV. Choose from List (10)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMidtermPart(tab.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    midtermPart === tab.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400">
              Verified Score: {midtermScoreStats.totalCorrect}/{midtermScoreStats.grandTotal} · MCQ{' '}
              {midtermScoreStats.mcqCorrect}/{midtermScoreStats.mcqTotal} · Enum{' '}
              {midtermScoreStats.enumScore}/{midtermScoreStats.enumTotal} · ID{' '}
              {midtermScoreStats.idCorrect}/{midtermScoreStats.idTotal} · Match{' '}
              {midtermScoreStats.matchingCorrect}/{midtermScoreStats.matchingTotal}
            </div>
          </div>
        ) : (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar max-w-full">
              {(
                [
                  { id: 'all', label: 'All Quiz Parts' },
                  { id: 'crossword', label: 'I. Crossword Puzzle (15)' },
                  { id: 'essays', label: 'II. Essays (4)' },
                  { id: 'bonus', label: 'Bonus (+3 pts)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMod2Part(tab.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    mod2Part === tab.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400">
              Crossword: {crosswordStats.solvedWords}/{crosswordStats.totalWords} words ·{' '}
              {crosswordStats.correctSquares}/{crosswordStats.totalSquares} letters
            </div>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* EXAM 1: FPE 101 MIDTERM EXAMINATION                                   */}
      {/* ===================================================================== */}
      {savedState.activePaper === 'midterm' && (
        <div className="space-y-8">
          {/* PART I: MULTIPLE CHOICES (#1 - #20) */}
          {(midtermPart === 'all' || midtermPart === 'mcq') && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    I. Multiple Choices (Items 1–20)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Select the best option for each item. Corrected keys replace erroneous handwritten marks (#5, #12, #13, #18).
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {midtermScoreStats.mcqCorrect}/{midtermScoreStats.mcqTotal} correct
                </span>
              </div>

              <div className="space-y-3.5">
                {midtermMcqs.map((q, idx) => {
                  const saved = quizAnswers[q.id];
                  const showFeedback = Boolean(saved) || Boolean(revealedMcqs[q.id]);

                  return (
                    <article
                      key={q.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono-tabular">
                          Item #{idx + 1} · Module {q.moduleId} · {q.topic}
                        </span>
                        <button
                          type="button"
                          onClick={() => onJumpToLesson(q.lessonId)}
                          className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Source Lesson →
                        </button>
                      </div>

                      <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                        {idx + 1}. {q.prompt}
                      </p>

                      {q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = saved?.userAnswer === opt;
                            const isCorrectOpt = optIdx === q.correctIndex;
                            let btnClass =
                              'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                            if (showFeedback) {
                              if (isCorrectOpt) {
                                btnClass =
                                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200';
                              } else if (isSelected && !saved?.isCorrect) {
                                btnClass =
                                  'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200';
                              } else {
                                btnClass =
                                  'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={Boolean(saved)}
                                onClick={() => handleMcqOptionClick(q, optIdx)}
                                className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-start justify-between gap-2.5 ${
                                  saved ? 'cursor-default' : ''
                                } ${btnClass}`}
                              >
                                <span className="flex items-start gap-2.5">
                                  <span className="font-mono-tabular text-xs font-semibold mt-0.5 shrink-0">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  <span className="leading-snug">{opt}</span>
                                </span>
                                {isSelected && (
                                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-900/10 dark:bg-white/10 shrink-0 mt-0.5">
                                    Your pick
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {showFeedback && saved && (
                        <div
                          className={`rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm space-y-1 ${
                            saved.isCorrect
                              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-950 dark:text-emerald-100'
                              : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/25 text-rose-950 dark:text-rose-100'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 font-semibold">
                              {saved.isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                  <span>Correct</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                                  <span>
                                    Incorrect · Correct Answer:{' '}
                                    {String.fromCharCode(65 + (q.correctIndex ?? 0))}.{' '}
                                    {q.options?.[q.correctIndex ?? 0]}
                                  </span>
                                </>
                              )}
                            </div>
                            <span className="text-[11px] font-medium opacity-75">
                              Answer locked
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* PART II: ENUMERATION (#21, #22, #23, #49-50) */}
          {(midtermPart === 'all' || midtermPart === 'enum') && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    II. Enumeration (Items 21, 22, 23 &amp; 49–50)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Type each item in any order. Duplicate or synonymous entries are graded once against verified course lists.
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {midtermScoreStats.enumScore}/{midtermScoreStats.enumTotal} points
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {MIDTERM_ENUMERATIONS.map((group) => {
                  const slotVals = savedState.enumInputs[group.id] || Array(group.requiredCount).fill('');
                  const isChecked = Boolean(savedState.enumChecked[group.id]);
                  const isRevealed = Boolean(revealedEnumKeys[group.id]);
                  const graded = gradeEnumerationGroup(group, slotVals);

                  return (
                    <article
                      key={group.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono-tabular">
                            Item #{group.itemNumber} · Module {group.moduleId} · {group.requiredCount}{' '}
                            {group.requiredCount === 1 ? 'item' : 'items'}
                          </span>
                          <button
                            type="button"
                            onClick={() => onJumpToLesson(group.lessonId)}
                            className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                          >
                            Source Lesson →
                          </button>
                        </div>

                        <div>
                          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                            {group.itemNumber}. {group.title}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                            {group.prompt}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {Array.from({ length: group.requiredCount }, (_, idx) => {
                            const val = slotVals[idx] || '';
                            const matchedCanonical = graded.slotMatchedBucket[idx];
                            const borderClass = isChecked
                              ? matchedCanonical
                                ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20'
                                : 'border-rose-400 bg-rose-50/40 dark:bg-rose-950/20'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950';

                            return (
                              <div key={idx} className="space-y-1">
                                <div className="relative flex items-center">
                                  <span className="absolute left-3 text-xs font-mono-tabular text-slate-400 select-none">
                                    {idx + 1}.
                                  </span>
                                  <input
                                    type="text"
                                    disabled={isChecked}
                                    value={val}
                                    onChange={(e) =>
                                      handleEnumSlotChange(
                                        group.id,
                                        idx,
                                        e.target.value,
                                        group.requiredCount
                                      )
                                    }
                                    placeholder={`Answer ${idx + 1}...`}
                                    className={`min-h-[42px] w-full pl-8 pr-8 py-2 rounded-lg border text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                                      isChecked ? 'cursor-not-allowed' : ''
                                    } ${borderClass}`}
                                  />
                                  {isChecked && (
                                    <span className="absolute right-2.5">
                                      {matchedCanonical ? (
                                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                      ) : (
                                        <XCircle className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                                      )}
                                    </span>
                                  )}
                                </div>
                                {isChecked && matchedCanonical && (
                                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400 pl-1">
                                    Matched: {matchedCanonical}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={isChecked}
                              onClick={() => handleCheckEnumGroup(group.id)}
                              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                isChecked
                                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                              }`}
                            >
                              {isChecked ? 'Checked' : 'Check Answers'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedEnumKeys((prev) => ({
                                  ...prev,
                                  [group.id]: !prev[group.id],
                                }))
                              }
                              className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{isRevealed ? 'Hide Key' : 'Reveal Key'}</span>
                            </button>
                            {!isChecked && (
                              <button
                                type="button"
                                onClick={() => handleResetEnumGroup(group.id)}
                                className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Clear</span>
                              </button>
                            )}
                          </div>

                          {isChecked && (
                            <span className="text-xs font-mono-tabular font-semibold text-slate-700 dark:text-slate-300">
                              Score: {graded.score}/{group.requiredCount}
                            </span>
                          )}
                        </div>

                        {(isChecked || isRevealed) && (
                          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-3 text-xs space-y-2">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              Official Answer Key:
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-700 dark:text-slate-300">
                              {group.buckets.map((b, bIdx) => (
                                <li key={b.id} className="flex items-start gap-1.5">
                                  <span className="font-mono-tabular text-slate-400">{bIdx + 1}.</span>
                                  <span>{b.canonical}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                              {group.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* PART III: IDENTIFICATION (1 - 15) */}
          {(midtermPart === 'all' || midtermPart === 'id') && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    III. Identification (Items 1–15)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Write the exact concept, term, or pioneer matching each clue (verified keys override errors on #2, #3, #12, #15).
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {midtermScoreStats.idCorrect}/{midtermScoreStats.idTotal} correct
                </span>
              </div>

              <div className="space-y-3">
                {MIDTERM_IDENTIFICATIONS.map((item) => {
                  const saved = quizAnswers[item.questionId];
                  const showFeedback = Boolean(saved) || Boolean(revealedIds[item.questionId]);

                  return (
                    <article
                      key={item.number}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono-tabular">
                          Identification #{item.number} · Module {item.moduleId}
                        </span>
                        <button
                          type="button"
                          onClick={() => onJumpToLesson(item.lessonId)}
                          className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Source Lesson →
                        </button>
                      </div>

                      <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                        {item.number}. {item.prompt}
                      </p>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (saved) return;
                          const raw = idInputs[item.questionId] ?? '';
                          handleDirectCheck(item.questionId, item.acceptedAnswers, raw);
                        }}
                        className="flex flex-col sm:flex-row gap-2.5"
                      >
                        <input
                          type="text"
                          disabled={Boolean(saved)}
                          value={idInputs[item.questionId] ?? (saved ? saved.userAnswer : '')}
                          onChange={(e) =>
                            setIdInputs((prev) => ({
                              ...prev,
                              [item.questionId]: e.target.value,
                            }))
                          }
                          placeholder="Type exact answer..."
                          className={`min-h-[42px] flex-1 px-3.5 py-2 rounded-lg border text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                            saved
                              ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 cursor-not-allowed'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950'
                          }`}
                        />
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="submit"
                            disabled={Boolean(saved)}
                            className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              saved
                                ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                            }`}
                          >
                            {saved ? 'Answered' : 'Check Answer'}
                          </button>
                          {!showFeedback && (
                            <button
                              type="button"
                              onClick={() => {
                                onRecordAnswer(item.questionId, false, '(Revealed)');
                                setRevealedIds((prev) => ({ ...prev, [item.questionId]: true }));
                              }}
                              className="min-h-[42px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Reveal</span>
                            </button>
                          )}
                        </div>
                      </form>

                      {showFeedback && saved && (
                        <div
                          className={`rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm space-y-1 ${
                            saved.isCorrect
                              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-950 dark:text-emerald-100'
                              : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/25 text-rose-950 dark:text-rose-100'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold flex items-center gap-1.5">
                              {saved.isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                  <span>Correct · {item.canonicalAnswer}</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                                  <span>Answer: {item.canonicalAnswer}</span>
                                </>
                              )}
                            </span>
                            <span className="text-[11px] font-medium opacity-75">
                              Answer locked
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item.explanation}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* PART IV: MATCHING TYPE — CHOOSE FROM THE LIST (1–10 vs Terms A–M) */}
          {(midtermPart === 'all' || midtermPart === 'matching') && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    IV. Matching Type — Choose from the List (1–10)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Match each description on the left with the correct letter (A–M) from the Terms bank on the right (3 terms are unused distractors).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={savedState.matchingChecked}
                    onClick={() =>
                      setSavedState((prev) => ({ ...prev, matchingChecked: true }))
                    }
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      savedState.matchingChecked
                        ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    {savedState.matchingChecked ? 'Checked (10)' : 'Check Matching (10)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealedMatching((prev) => !prev)}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{revealedMatching ? 'Hide Key' : 'Reveal Key'}</span>
                  </button>
                  {!savedState.matchingChecked && (
                    <button
                      type="button"
                      onClick={() => {
                        setSavedState((prev) => ({
                          ...prev,
                          matchingSelections: {},
                        }));
                        setRevealedMatching(false);
                      }}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Column: Descriptions 1–10 */}
                <div className="lg:col-span-8 space-y-2.5">
                  {MIDTERM_MATCHING_ITEMS.map((item) => {
                    const chosen = savedState.matchingSelections[item.number] || '';
                    const isCorrect = chosen === item.correctLetter;
                    const isChecked = savedState.matchingChecked;
                    const isActiveRow = activeMatchingRow === item.number;
                    const correctTerm =
                      MIDTERM_MATCHING_TERMS.find((t) => t.letter === item.correctLetter)?.term ||
                      '';

                    return (
                      <div
                        key={item.number}
                        onClick={() => {
                          if (!isChecked) setActiveMatchingRow(item.number);
                        }}
                        className={`rounded-xl border p-3.5 sm:p-4 transition-colors space-y-2 ${
                          isChecked
                            ? isCorrect
                              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20'
                              : 'border-rose-300 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/20'
                            : isActiveRow
                            ? 'border-indigo-400 dark:border-indigo-500 bg-white dark:bg-slate-900'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 shrink-0 w-5">
                              {item.number}.
                            </span>
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                              {item.description}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0">
                            <select
                              aria-label={`Select term for item ${item.number}`}
                              disabled={isChecked}
                              value={chosen}
                              onChange={(e) => handleSelectMatching(item.number, e.target.value)}
                              className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                                isChecked
                                  ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 cursor-not-allowed'
                                  : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              <option value="">Choose A–M...</option>
                              {MIDTERM_MATCHING_TERMS.map((term) => (
                                <option key={term.letter} value={term.letter}>
                                  {term.letter}. {term.term}
                                </option>
                              ))}
                            </select>

                            {isChecked && (
                              <span className="shrink-0" title={isCorrect ? 'Correct' : 'Incorrect'}>
                                {isCorrect ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                                )}
                              </span>
                            )}
                          </div>
                        </div>

                        {(isChecked || revealedMatching) && (
                          <div className="pl-7 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200/60 dark:border-slate-800">
                            <span>
                              <strong className="text-slate-900 dark:text-slate-200">
                                Key: {item.correctLetter}. {correctTerm}
                              </strong>{' '}
                              — {item.explanation}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onJumpToLesson(item.lessonId);
                              }}
                              className="text-teal-700 dark:text-teal-400 font-medium hover:underline whitespace-nowrap shrink-0"
                            >
                              Lesson →
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Right Column: Terms Bank (A–M) */}
                <aside className="lg:col-span-4 lg:sticky lg:top-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Terms Bank (A–M)
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {savedState.matchingChecked
                          ? 'Matching answers locked after checking'
                          : activeMatchingRow
                          ? `Click a term to assign to Item #${activeMatchingRow}`
                          : 'Select an item on the left or pick from dropdowns'}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                    {MIDTERM_MATCHING_TERMS.map((term) => {
                      const assignedCount = Object.values(savedState.matchingSelections).filter(
                        (v) => v === term.letter
                      ).length;
                      const isAssignedToActive =
                        activeMatchingRow !== null &&
                        savedState.matchingSelections[activeMatchingRow] === term.letter;

                      return (
                        <button
                          key={term.letter}
                          type="button"
                          disabled={savedState.matchingChecked}
                          onClick={() => {
                            if (savedState.matchingChecked) return;
                            if (activeMatchingRow !== null) {
                              if (isAssignedToActive) {
                                handleSelectMatching(activeMatchingRow, '');
                              } else {
                                handleSelectMatching(activeMatchingRow, term.letter);
                                if (activeMatchingRow < MIDTERM_MATCHING_ITEMS.length) {
                                  setActiveMatchingRow(activeMatchingRow + 1);
                                }
                              }
                            }
                          }}
                          className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors ${
                            savedState.matchingChecked ? 'cursor-default opacity-80' : ''
                          } ${
                            isAssignedToActive
                              ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 font-semibold'
                              : assignedCount > 0
                              ? 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400'
                              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span>
                            <span className="font-mono-tabular font-semibold mr-1.5">
                              {term.letter}.
                            </span>
                            {term.term}
                          </span>
                          {assignedCount > 0 && (
                            <span className="text-[11px] font-mono-tabular text-indigo-600 dark:text-indigo-400">
                              used{assignedCount > 1 ? ` ×${assignedCount}` : ''}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </aside>
              </div>
            </section>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* EXAM 2: FPE MODULE 2 QUIZ (CROSSWORD, ESSAYS, BONUS)                  */}
      {/* ===================================================================== */}
      {savedState.activePaper === 'mod2-quiz' && (
        <div className="space-y-8">
          {/* PART I: INTERACTIVE CROSSWORD PUZZLE */}
          {(mod2Part === 'all' || mod2Part === 'crossword') && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    I. Interactive Crossword Puzzle (Module 2)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Click any square or clue to type. Click an intersecting square twice to switch between Across and Down. Note: 12 Down uses verified 5-letter <strong>ZABUR</strong> intersecting <em>RAMAYANA</em>.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSavedState((prev) => ({ ...prev, crosswordChecked: true }))
                    }
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Check Crossword
                  </button>
                  <button
                    type="button"
                    onClick={handleRevealActiveWord}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    Reveal Word ({activeClue.number} {activeClue.direction === 'across' ? 'A' : 'D'})
                  </button>
                  <button
                    type="button"
                    onClick={handleRevealEntireCrossword}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal All</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClearCrossword}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>

              {/* Active Clue Banner */}
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm text-slate-900 dark:text-slate-100">
                  <span className="font-mono-tabular font-semibold text-indigo-700 dark:text-indigo-300 mr-2">
                    {activeClue.number} {activeClue.direction.toUpperCase()} ({activeClue.answer.length}{' '}
                    letters):
                  </span>
                  <span>{activeClue.clue}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToLesson(activeClue.lessonId)}
                  className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Source Lesson →
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* 13x13 Interactive Grid */}
                <div className="xl:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 sm:p-5 flex flex-col items-center justify-center overflow-x-auto">
                  <div
                    role="grid"
                    aria-label="FPE Module 2 Crossword Grid"
                    className="inline-grid gap-0.5 sm:gap-1 select-none"
                    style={{
                      gridTemplateColumns: `repeat(${MOD2_CROSSWORD_COLS}, minmax(0, 1fr))`,
                    }}
                  >
                    {CROSSWORD_MATRIX.map((rowArr, r) =>
                      rowArr.map((cell, c) => {
                        const key = `${r}-${c}`;
                        if (!cell) {
                          return (
                            <div
                              key={key}
                              aria-hidden="true"
                              className="w-6 h-6 sm:w-8 sm:h-8 rounded-[3px] bg-transparent"
                            />
                          );
                        }

                        const userChar = (savedState.crosswordGrid[key] || '').toUpperCase();
                        const isFocused = focusedCellKey === key;
                        const isInActiveWord = activeClueCellKeys.has(key);
                        const isChecked = savedState.crosswordChecked && userChar !== '';
                        const isRight = isChecked && userChar === cell.expected;
                        const isWrong = isChecked && userChar !== cell.expected;

                        let cellStyle =
                          'border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100';
                        if (isRight) {
                          cellStyle =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200';
                        } else if (isWrong) {
                          cellStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                        } else if (isFocused) {
                          cellStyle =
                            'border-indigo-600 ring-2 ring-indigo-500/40 bg-indigo-100 dark:bg-indigo-900/70 text-slate-950 dark:text-white';
                        } else if (isInActiveWord) {
                          cellStyle =
                            'border-indigo-400 dark:border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/35 text-slate-900 dark:text-slate-100';
                        }

                        return (
                          <div
                            key={key}
                            onClick={() => handleFocusCell(r, c, true)}
                            className={`relative w-6 h-6 sm:w-8 sm:h-8 rounded-[3px] border transition-colors cursor-pointer ${cellStyle}`}
                          >
                            {cell.number !== undefined && (
                              <span className="pointer-events-none absolute top-[1px] left-[2px] text-[8px] sm:text-[9px] leading-none font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
                                {cell.number}
                              </span>
                            )}
                            <input
                              ref={(el) => {
                                cellRefs.current[key] = el;
                              }}
                              type="text"
                              inputMode="text"
                              maxLength={2}
                              aria-label={`Row ${r + 1} Column ${c + 1}${
                                cell.number ? `, Clue ${cell.number}` : ''
                              }`}
                              value={userChar}
                              onFocus={() => handleFocusCell(r, c, false)}
                              onChange={(e) => handleCellInput(r, c, e.target.value)}
                              onKeyDown={(e) => handleCellKeyDown(r, c, e)}
                              className="w-full h-full bg-transparent text-center font-mono-tabular font-bold text-xs sm:text-sm uppercase focus:outline-none pt-1 cursor-pointer text-inherit"
                            />
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Across & Down Clue Lists */}
                <div className="xl:col-span-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-4">
                  {/* ACROSS */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 pb-1.5 border-b border-slate-100 dark:border-slate-800">
                      Across ({acrossClues.length})
                    </h4>
                    <div className="space-y-1.5">
                      {acrossClues.map((clue) => {
                        const active = activeClueId === clue.id;
                        const solved = savedState.crosswordChecked && isWordSolved(clue);
                        return (
                          <button
                            key={clue.id}
                            type="button"
                            onClick={() => handleSelectClueFromList(clue)}
                            className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors flex items-start justify-between gap-2 ${
                              active
                                ? 'border-indigo-400 dark:border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/35 text-slate-900 dark:text-slate-100'
                                : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <span>
                              <strong className="font-mono-tabular mr-1.5">{clue.number}.</strong>
                              {clue.clue}{' '}
                              <span className="text-slate-400 font-mono-tabular">
                                ({clue.answer.length})
                              </span>
                            </span>
                            {solved && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* DOWN */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 pb-1.5 border-b border-slate-100 dark:border-slate-800">
                      Down ({downClues.length})
                    </h4>
                    <div className="space-y-1.5">
                      {downClues.map((clue) => {
                        const active = activeClueId === clue.id;
                        const solved = savedState.crosswordChecked && isWordSolved(clue);
                        return (
                          <button
                            key={clue.id}
                            type="button"
                            onClick={() => handleSelectClueFromList(clue)}
                            className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors flex items-start justify-between gap-2 ${
                              active
                                ? 'border-indigo-400 dark:border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/35 text-slate-900 dark:text-slate-100'
                                : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <span>
                              <strong className="font-mono-tabular mr-1.5">{clue.number}.</strong>
                              {clue.clue}{' '}
                              <span className="text-slate-400 font-mono-tabular">
                                ({clue.answer.length})
                              </span>
                            </span>
                            {solved && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* PART II: ESSAYS (#1 - #4) */}
          {(mod2Part === 'all' || mod2Part === 'essays') && (
            <section className="space-y-4">
              <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  II. Essay Questions (Items 1–4)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Draft your responses to the four Part II prompts and compare them against the verified model answers and grading points.
                </p>
              </div>

              <div className="space-y-4">
                {mod2Essays.map((essay, idx) => {
                  const draft = savedState.essayDrafts[essay.id] || '';
                  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;
                  const showModel = Boolean(revealedEssays[essay.id]);

                  return (
                    <article
                      key={essay.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono-tabular">
                          Part II Essay #{idx + 1} · Target ~{essay.targetWords} words
                        </span>
                        <span className="font-mono-tabular">{wordCount} words drafted</span>
                      </div>

                      <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                        {idx + 1}. {essay.prompt}
                      </h4>

                      <textarea
                        rows={4}
                        value={draft}
                        onChange={(e) =>
                          setSavedState((prev) => ({
                            ...prev,
                            essayDrafts: { ...prev.essayDrafts, [essay.id]: e.target.value },
                          }))
                        }
                        placeholder="Draft your explanation here..."
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedEssays((prev) => ({
                              ...prev,
                              [essay.id]: !prev[essay.id],
                            }))
                          }
                          className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{showModel ? 'Hide Model Answer' : 'View Key Points & Model Answer'}</span>
                        </button>
                      </div>

                      {showModel && (
                        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3 text-xs sm:text-sm">
                          <div className="space-y-1">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              Key Scoring Checkpoints:
                            </div>
                            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                              {essay.rubric.map((r) => (
                                <li key={r.id}>
                                  • <strong>{r.label}</strong> ({r.maxPoints} pts): {r.description}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              Model Response:
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                              {essay.modelAnswer}
                            </p>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* BONUS QUESTION (+3 PTS) */}
          {(mod2Part === 'all' || mod2Part === 'bonus') && bonusQuestion && (
            <section className="space-y-3">
              <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Bonus Question (+3 Points)
                </h3>
              </div>

              {(() => {
                const saved = quizAnswers[bonusQuestion.id];
                const showFeedback = Boolean(saved) || Boolean(revealedIds[bonusQuestion.id]);
                return (
                  <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Additional 3 Points · Module 2 Lesson 7</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onJumpToLesson(bonusQuestion.lessonId)}
                        className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                      >
                        Source Lesson →
                      </button>
                    </div>

                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                      For additional 3 points, identify the real name of Buddha.
                    </p>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (saved) return;
                        const raw = idInputs[bonusQuestion.id] ?? '';
                        handleDirectCheck(
                          bonusQuestion.id,
                          bonusQuestion.acceptedAnswers || [],
                          raw
                        );
                      }}
                      className="flex flex-col sm:flex-row gap-2.5"
                    >
                      <input
                        type="text"
                        disabled={Boolean(saved)}
                        value={idInputs[bonusQuestion.id] ?? (saved ? saved.userAnswer : '')}
                        onChange={(e) =>
                          setIdInputs((prev) => ({
                            ...prev,
                            [bonusQuestion.id]: e.target.value,
                          }))
                        }
                        placeholder="Type the historical name of the Buddha..."
                        className={`min-h-[42px] flex-1 px-3.5 py-2 rounded-lg border text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                          saved
                            ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 cursor-not-allowed'
                            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950'
                        }`}
                      />
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="submit"
                          disabled={Boolean(saved)}
                          className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            saved
                              ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          }`}
                        >
                          {saved ? 'Answered' : 'Check Answer'}
                        </button>
                        {!showFeedback && (
                          <button
                            type="button"
                            onClick={() => {
                              onRecordAnswer(bonusQuestion.id, false, '(Revealed)');
                              setRevealedIds((prev) => ({
                                ...prev,
                                [bonusQuestion.id]: true,
                              }));
                            }}
                            className="min-h-[42px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                          >
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>Reveal</span>
                          </button>
                        )}
                      </div>
                    </form>

                    {showFeedback && saved && (
                      <div
                        className={`rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm space-y-1 ${
                          saved.isCorrect
                            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-950 dark:text-emerald-100'
                            : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/25 text-rose-950 dark:text-rose-100'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="font-semibold flex items-center gap-1.5">
                            {saved.isCorrect ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                <span>Correct · {bonusQuestion.canonicalAnswer}</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                                <span>Answer: {bonusQuestion.canonicalAnswer}</span>
                              </>
                            )}
                          </div>
                          <span className="text-[11px] font-medium opacity-75">
                            Answer locked
                          </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          {bonusQuestion.explanation}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })()}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
