import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, CheckCircle, XCircle, Trophy, ArrowRight, RefreshCcw } from "lucide-react";

const quizQuestions = [
  {
    question: "What is the maximum tax relief for 'Lifestyle' purchases (e.g., smartphone, PC, books) for a single assessment year?",
    options: ["RM 1,000", "RM 2,500", "RM 3,000", "RM 5,000"],
    answer: 1,
    explanation: "The standard lifestyle tax relief is capped at RM 2,500 per year."
  },
  {
    question: "How long must you keep your receipts and tax documents for LHDN audit purposes?",
    options: ["3 years", "5 years", "7 years", "10 years"],
    answer: 2,
    explanation: "LHDN requires you to keep all tax-related documents and receipts for 7 years from the end of the year in which the tax return is furnished."
  },
  {
    question: "Which of the following is NOT typically eligible for tax relief in Malaysia?",
    options: ["Medical expenses for parents", "Life insurance premiums", "Groceries and daily meals", "SSPN-i deposits for children"],
    answer: 2,
    explanation: "Groceries and daily meals are considered personal living expenses and are not eligible for tax relief."
  },
  {
    question: "When is the usual deadline for individuals without business income to submit their e-Filing (Form BE)?",
    options: ["31st March", "30th April", "30th June", "31st December"],
    answer: 1,
    explanation: "The deadline for individuals without business income (Form BE) is typically 30th April (with a 15-day grace period for e-Filing)."
  }
];

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === quizQuestions[currentQ].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Tax & Finance Quiz</h1>
        <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
          Test your knowledge on Malaysian tax reliefs and financial literacy.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm"
          >
            <div className="flex justify-between items-center mb-6 text-sm font-medium text-slate-500">
              <span>Question {currentQ + 1} of {quizQuestions.length}</span>
              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">Score: {score}</span>
            </div>

            <h2 className="text-xl font-semibold text-slate-800 mb-8 leading-relaxed">
              {quizQuestions[currentQ].question}
            </h2>

            <div className="space-y-4 mb-8">
              {quizQuestions[currentQ].options.map((option, idx) => {
                let btnClass = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";
                let icon = null;

                if (isAnswered) {
                  if (idx === quizQuestions[currentQ].answer) {
                    btnClass = "bg-emerald-50 border-emerald-500 text-emerald-800";
                    icon = <CheckCircle className="w-5 h-5 text-emerald-500" />;
                  } else if (idx === selectedOption) {
                    btnClass = "bg-red-50 border-red-500 text-red-800";
                    icon = <XCircle className="w-5 h-5 text-red-500" />;
                  } else {
                    btnClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ${btnClass}`}
                  >
                    <span className="font-medium">{option}</span>
                    {icon}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 text-blue-800 text-sm leading-relaxed"
              >
                <strong>Explanation:</strong> {quizQuestions[currentQ].explanation}
              </motion.div>
            )}

            <div className="flex justify-end">
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {currentQ < quizQuestions.length - 1 ? "Next Question" : "See Results"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm text-center space-y-6"
          >
            <div className="w-24 h-24 bg-yellow-100 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Quiz Completed!</h2>
            <p className="text-slate-600 text-lg">
              You scored <span className="font-bold text-orange-600 text-2xl">{score}</span> out of {quizQuestions.length}.
            </p>
            
            <div className="pt-6">
              <button
                onClick={resetQuiz}
                className="bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-8 rounded-xl shadow-md transition-all flex items-center gap-2 mx-auto"
              >
                <RefreshCcw className="w-4 h-4" />
                Try Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
