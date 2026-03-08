import { useState } from "react";
import { getFinancialAdvice } from "@/services/gemini";
import { motion } from "motion/react";
import { BookOpen, Search, FileText, CheckCircle2, Loader2 } from "lucide-react";
import Markdown from "react-markdown";

export default function TaxGuide() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;

    setIsLoading(true);
    try {
      const advice = await getFinancialAdvice(`Explain LHDN tax filing regarding: ${topic}. Provide step-by-step guidelines, proper documentation tips, and relief information if applicable. Keep it simple and use bullet points.`);
      setResult(advice);
    } catch (error) {
      setResult("Error fetching tax guide. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <BookOpen className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Tax Filing Guide</h1>
        <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
          Navigate LHDN e-Filing with ease. Search for specific reliefs, documentation tips, or general guidelines.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm"
      >
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Lifestyle relief, medical expenses, EA form..."
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all text-slate-800"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !topic}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 px-8 rounded-xl shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Get Guide"}
          </button>
        </form>
      </motion.div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-purple-50 border border-purple-100 rounded-3xl p-6 md:p-8 shadow-sm"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-purple-200 p-2 rounded-lg text-purple-700 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-semibold text-purple-900 mt-1">AI Tax Guide</h2>
          </div>
          <div className="prose prose-purple max-w-none prose-p:leading-relaxed prose-li:marker:text-purple-500 prose-strong:text-purple-900">
            <Markdown>{result}</Markdown>
          </div>
        </motion.div>
      )}

      {/* Quick Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Documentation Tips
          </h3>
          <ul className="space-y-3 text-slate-600 text-sm">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              Keep all receipts for at least 7 years.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              Scan thermal receipts as they fade over time.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              Organize digital receipts in folders by year and category.
            </li>
          </ul>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Common Reliefs
          </h3>
          <ul className="space-y-3 text-slate-600 text-sm">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              Lifestyle (RM2,500): Books, PC, smartphone, sports equipment.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              Medical (RM10,000): Serious diseases, fertility, full medical checkup.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              Life Insurance & EPF (RM7,000).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
