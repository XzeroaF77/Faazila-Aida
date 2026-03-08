import { motion } from "motion/react";
import { Video as VideoIcon, PlayCircle } from "lucide-react";

const videos = [
  {
    id: "demo",
    title: "Majulah Duit App Demo",
    desc: "See how a fresh graduate uses Majulah Duit to understand their EA form and get an 'Aha!' moment.",
    thumbnail: "https://picsum.photos/seed/appdemo/640/360",
    duration: "1:00",
    category: "App Guide"
  },
  {
    id: "tax",
    title: "LHDN e-Filing 101",
    desc: "Step-by-step guide to filing your personal income tax in Malaysia.",
    thumbnail: "https://picsum.photos/seed/taxfiling/640/360",
    duration: "5:30",
    category: "Tax Guide"
  },
  {
    id: "saving",
    title: "Stop Impulse Buying!",
    desc: "Psychological tricks to stop wasting money on Shopee/Lazada and save for your first home.",
    thumbnail: "https://picsum.photos/seed/savingmoney/640/360",
    duration: "4:15",
    category: "Financial Literacy"
  },
  {
    id: "epf",
    title: "Understanding EPF & SOCSO",
    desc: "What are these deductions on your payslip and why they matter for your future.",
    thumbnail: "https://picsum.photos/seed/epfsocso/640/360",
    duration: "6:45",
    category: "Financial Literacy"
  }
];

export default function Videos() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <VideoIcon className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Video Hub</h1>
        <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
          Learn how to use the app, get tax filing tips, and improve your financial literacy with our video guides.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map((video, idx) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm group cursor-pointer hover:shadow-md transition-all"
          >
            <div className="relative aspect-video bg-slate-100 overflow-hidden">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <PlayCircle className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
              </div>
              <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded-md backdrop-blur-sm">
                {video.duration}
              </div>
              <div className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                {video.category}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-rose-600 transition-colors">
                {video.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                {video.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
