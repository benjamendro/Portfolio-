'use client';

interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
}

const SUGGESTED_QUESTIONS = [
  'כמה תושבים יש בגליל המזרחי?',
  'איך השתנה מדד המחירים לצרכן בשנה האחרונה?',
  'אילו מאגרי מידע פתוחים קיימים על חינוך?',
  'מה שיעור האבטלה בצפון הארץ?',
  'כמה בתי ספר יש בנצרת?',
  'תראה לי את כל הארגונים שמפרסמים מידע פתוח',
];

export function SuggestedQuestions({ onSelect }: SuggestedQuestionsProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 px-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-zinc-100 mb-2">
          מרכז הידע - גליל מזרחי
        </h2>
        <p className="text-zinc-400 text-sm">
          שאל שאלות על נתונים ציבוריים ישראליים וקבל תשובות מבוססות נתונים
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
        {SUGGESTED_QUESTIONS.map((q, i) => (
          <button
            key={i}
            onClick={() => onSelect(q)}
            className="text-right p-4 rounded-xl border border-zinc-700 bg-zinc-800/50 text-sm text-zinc-300 hover:bg-zinc-700 hover:text-zinc-100 hover:border-zinc-600 transition-all"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
