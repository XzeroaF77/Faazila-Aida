import { useState } from "react";
import { getSalaryBreakdown } from "@/services/gemini";
import { motion } from "motion/react";
import { Calculator, Loader2, Info } from "lucide-react";
import Markdown from "react-markdown";

export default function Salary() {
  const [salary, setSalary] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!salary || isNaN(Number(salary))) return;

    setIsLoading(true);
    try {
      const breakdown = await getSalaryBreakdown(salary);
      setResult(breakdown);
    } catch (error) {
      setResult("Error calculating salary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <Calculator className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Salary Estimator</h1>
        <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
          Enter your gross monthly salary to get an AI-powered breakdown of your EPF, SOCSO, and estimated PCB deductions.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm"
      >
        <form onSubmit={handleCalculate} className="space-y-6">
          <div>
            <label htmlFor="salary" className="block text-sm font-medium text-slate-700 mb-2">
              Gross Monthly Salary (RM)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">RM</span>
              <input
                type="number"
                id="salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="4500"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-lg font-medium text-slate-800"
                required
                min="0"
                step="100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !salary}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Calculating...
              </>
            ) : (
              "Calculate Breakdown"
            )}
          </button>
        </form>
      </motion.div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 md:p-8 shadow-sm"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-emerald-200 p-2 rounded-lg text-emerald-700 shrink-0">
              <Info className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-semibold text-emerald-900 mt-1">Your AI Breakdown</h2>
          </div>
          <div className="prose prose-emerald max-w-none prose-p:leading-relaxed prose-li:marker:text-emerald-500 prose-strong:text-emerald-900">
            <Markdown>{result}</Markdown>
          </div>
        </motion.div>
      )}
    </div>
  );
}
