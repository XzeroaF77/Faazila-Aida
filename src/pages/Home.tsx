import { useState, useEffect } from "react";
import { getMotivationalQuote } from "@/services/gemini";
import { motion } from "motion/react";
import { ArrowRight, AlertTriangle, Wallet, BookOpen, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Markdown from "react-markdown";

export default function Home() {
  const [quote, setQuote] = useState("Loading motivation...");

  useEffect(() => {
    getMotivationalQuote().then(setQuote);
  }, []);

  return (
    <div className="space-y-8 pb-24 md:pb-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-emerald-600 to-teal-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Smarter Money for a Resilient Malaysia.
          </h1>
          <p className="text-emerald-50 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
            Confused by your paycheck? Worried about filing taxes? Majulah Duit helps you navigate EPF, SOCSO, PCB, and LHDN with AI-powered guidance tailored for Malaysians.
          </p>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-inner">
            <p className="text-xl font-medium italic text-emerald-50">
              <Markdown>{quote}</Markdown>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Alert Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4 shadow-sm"
      >
        <div className="bg-amber-100 p-3 rounded-full text-amber-600 shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-amber-900 mb-1">EA Form Deadline Approaching!</h3>
          <p className="text-amber-800 text-sm leading-relaxed">
            Employers must distribute EA Forms by the last day of February. Make sure you have yours ready for e-Filing (due April 30th for individuals without business income).
          </p>
        </div>
      </motion.div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "Salary Estimator",
            desc: "Calculate your net pay after EPF, SOCSO, and PCB deductions.",
            icon: Wallet,
            to: "/salary",
            color: "bg-blue-50 text-blue-600 border-blue-100",
          },
          {
            title: "Tax Guide",
            desc: "Step-by-step guidelines and relief information for LHDN e-Filing.",
            icon: BookOpen,
            to: "/tax",
            color: "bg-purple-50 text-purple-600 border-purple-100",
          },
          {
            title: "Tax Quiz",
            desc: "Test your knowledge on tax reliefs and proper documentation.",
            icon: HelpCircle,
            to: "/quiz",
            color: "bg-orange-50 text-orange-600 border-orange-100",
          },
        ].map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
          >
            <Link
              to={card.to}
              className="block h-full bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-all hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center mb-4`}>
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">
                {card.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                {card.desc}
              </p>
              <div className="flex items-center text-emerald-600 font-medium text-sm">
                Get Started <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
