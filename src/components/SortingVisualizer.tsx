import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, FastForward } from 'lucide-react';

export const SortingVisualizer = () => {
  const [array, setArray] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  const [comparing, setComparing] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [speed, setSpeed] = useState(50);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetArray = () => {
    const newArray = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100) + 10);
    setArray(newArray);
    setComparing([]);
    setSorted([]);
    setSorting(false);
  };

  useEffect(() => {
    resetArray();
  }, []);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const bubbleSort = async () => {
    setSorting(true);
    let arr = [...array];
    let n = arr.length;
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparing([j, j + 1]);
        await sleep(speed);
        
        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
        }
      }
      setSorted((prev) => [...prev, n - i - 1]);
    }
    setComparing([]);
    setSorting(false);
  };

  return (
    <div className="bg-white border border-zinc-100 rounded-3xl p-6 shadow-sm mb-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold text-zinc-900">算法可视化：冒泡排序</h3>
          <p className="text-sm text-zinc-500">直观理解元素交换的过程</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={resetArray}
            disabled={sorting}
            className="p-2 hover:bg-zinc-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-5 h-5 text-zinc-600" />
          </button>
          <button 
            onClick={bubbleSort}
            disabled={sorting}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-xl font-semibold hover:bg-zinc-800 transition-colors disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-current" />
            开始演示
          </button>
        </div>
      </div>

      <div className="flex items-end justify-center gap-1 h-48 mb-6">
        {array.map((val, idx) => (
          <motion.div
            key={idx}
            layout
            initial={{ height: 0 }}
            animate={{ 
              height: `${val}%`,
              backgroundColor: comparing.includes(idx) 
                ? '#18181b' 
                : sorted.includes(idx) 
                  ? '#10b981' 
                  : '#e4e4e7'
            }}
            className="w-full rounded-t-md transition-colors duration-200"
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-400 font-medium uppercase tracking-wider">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-zinc-200" />
            待排序
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-zinc-900" />
            比较中
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            已就绪
          </div>
        </div>
        <div>数组长度: {array.length}</div>
      </div>
    </div>
  );
};
