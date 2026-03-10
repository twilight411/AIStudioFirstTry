import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Code2, 
  ChevronRight, 
  BrainCircuit, 
  Trophy, 
  Search,
  Menu,
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import Markdown from 'react-markdown';
import { ROADMAP_DATA, RoadmapNode } from './constants';
import { getAlgorithmExplanation, getPracticeProblem } from './services/geminiService';
import { cn } from './lib/utils';
import { SortingVisualizer } from './components/SortingVisualizer';

// --- Components ---

const Sidebar = ({ 
  selectedId, 
  onSelect, 
  isOpen, 
  setIsOpen 
}: { 
  selectedId: string; 
  onSelect: (id: string) => void; 
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside 
        className={cn(
          "fixed top-0 left-0 bottom-0 w-72 bg-white border-r border-zinc-200 z-50 lg:relative lg:translate-x-0 transition-transform duration-300",
          !isOpen && "-translate-x-full"
        )}
      >
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-zinc-900 tracking-tight">算法指南</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden">
            <X className="w-5 h-5 text-zinc-500" />
          </button>
        </div>

        <nav className="p-4 space-y-8 overflow-y-auto h-[calc(100vh-80px)]">
          {['基础', '中级', '高级'].map((level) => (
            <div key={level}>
              <h3 className="px-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                {level}阶段
              </h3>
              <div className="space-y-1">
                {ROADMAP_DATA.filter(n => n.level === level).map((node) => (
                  <button
                    key={node.id}
                    onClick={() => {
                      onSelect(node.id);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                      selectedId === node.id 
                        ? "bg-zinc-900 text-white shadow-lg shadow-zinc-200" 
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                    )}
                  >
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      selectedId === node.id ? "bg-white" : "bg-zinc-300"
                    )} />
                    {node.title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </motion.aside>
    </>
  );
};

const AlgorithmContent = ({ node }: { node: RoadmapNode }) => {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'learn' | 'practice'>('learn');

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setExplanation(null);
      setProblem(null);
      try {
        const exp = await getAlgorithmExplanation(node.title);
        setExplanation(exp || "无法获取解释。");
      } catch (e) {
        setExplanation("获取解释时出错。");
      }
      setLoading(false);
    }
    fetchData();
  }, [node.id]);

  const handleFetchProblem = async () => {
    if (problem) return;
    setLoading(true);
    try {
      const prob = await getPracticeProblem(node.title);
      setProblem(prob || "无法获取练习题。");
    } catch (e) {
      setProblem("获取练习题时出错。");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 lg:px-8">
      <header className="mb-12">
        <div className="flex items-center gap-2 text-zinc-500 text-sm mb-4">
          <span>{node.category}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-zinc-900 font-medium">{node.level}</span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight mb-4">
          {node.title}
        </h1>
        <p className="text-xl text-zinc-600 leading-relaxed max-w-2xl">
          {node.description}
        </p>
      </header>

      {node.id === 'sorting' && <SortingVisualizer />}

      <div className="flex gap-1 p-1 bg-zinc-100 rounded-2xl w-fit mb-8">
        <button 
          onClick={() => setActiveTab('learn')}
          className={cn(
            "px-6 py-2 rounded-xl text-sm font-semibold transition-all",
            activeTab === 'learn' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          )}
        >
          核心知识
        </button>
        <button 
          onClick={() => {
            setActiveTab('practice');
            handleFetchProblem();
          }}
          className={cn(
            "px-6 py-2 rounded-xl text-sm font-semibold transition-all",
            activeTab === 'practice' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          )}
        >
          实战演练
        </button>
      </div>

      <div className="relative min-h-[400px]">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10 rounded-3xl">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-4 border-zinc-200 border-t-zinc-900 rounded-full animate-spin" />
              <p className="text-zinc-500 font-medium animate-pulse">AI 正在思考中...</p>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeTab === 'learn' ? (
            <motion.div
              key="learn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="prose prose-zinc prose-lg max-w-none bg-white p-8 lg:p-12 rounded-3xl border border-zinc-100 shadow-sm"
            >
              {explanation ? (
                <div className="markdown-body">
                  <Markdown>{explanation}</Markdown>
                </div>
              ) : !loading && (
                <div className="text-center py-20 text-zinc-400">
                  选择一个主题开始学习
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="practice"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="prose prose-zinc prose-lg max-w-none bg-zinc-900 text-zinc-100 p-8 lg:p-12 rounded-3xl shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-8 text-zinc-400">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <span className="text-sm font-bold uppercase tracking-widest">AI 挑战题</span>
              </div>
              {problem ? (
                <div className="markdown-body dark-markdown">
                  <Markdown>{problem}</Markdown>
                </div>
              ) : !loading && (
                <div className="text-center py-20 text-zinc-500">
                  点击上方按钮生成练习题
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedId, setSelectedId] = useState(ROADMAP_DATA[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const selectedNode = ROADMAP_DATA.find(n => n.id === selectedId) || ROADMAP_DATA[0];

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex font-sans selection:bg-zinc-900 selection:text-white">
      <Sidebar 
        selectedId={selectedId} 
        onSelect={setSelectedId} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-zinc-100 px-4 py-4 flex items-center justify-between z-30 lg:hidden">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-zinc-900" />
          </button>
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-zinc-900" />
            <span className="font-bold text-zinc-900">算法指南</span>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        <AlgorithmContent node={selectedNode} />

        {/* Footer Info */}
        <footer className="max-w-4xl mx-auto px-8 py-12 border-t border-zinc-100 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
              <h4 className="font-bold text-zinc-900 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-zinc-500" />
                学习建议
              </h4>
              <p className="text-sm text-zinc-600 leading-relaxed">
                不要只是阅读代码，尝试在纸上模拟算法的执行过程。理解复杂度分析是掌握算法设计的第一步。
              </p>
            </div>
            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
              <h4 className="font-bold text-zinc-900 mb-2 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-zinc-500" />
                推荐资源
              </h4>
              <ul className="text-sm text-zinc-600 space-y-1">
                <li>• LeetCode (力扣) - 刷题必备</li>
                <li>• 《算法导论》- 理论经典</li>
                <li>• Hello 算法 - 动画图解</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center text-zinc-400 text-xs">
            © 2024 算法设计学习指南 · 由 Gemini AI 驱动
          </div>
        </footer>
      </main>
    </div>
  );
}
