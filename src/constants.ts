export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  level: '基础' | '中级' | '高级';
  category: '数据结构' | '基础算法' | '设计思想' | '进阶主题';
}

export const ROADMAP_DATA: RoadmapNode[] = [
  {
    id: 'complexity',
    title: '复杂度分析',
    description: '理解大 O 表示法，掌握时间与空间复杂度的权衡。',
    level: '基础',
    category: '基础算法'
  },
  {
    id: 'arrays-lists',
    title: '数组与链表',
    description: '最基础的线性结构，理解内存分配与指针操作。',
    level: '基础',
    category: '数据结构'
  },
  {
    id: 'sorting',
    title: '经典排序算法',
    description: '冒泡、插入、快速排序、归并排序等，理解分治思想。',
    level: '基础',
    category: '基础算法'
  },
  {
    id: 'recursion',
    title: '递归与回溯',
    description: '理解函数自调用，解决排列组合、迷宫等问题。',
    level: '中级',
    category: '设计思想'
  },
  {
    id: 'dp',
    title: '动态规划 (DP)',
    description: '掌握最优子结构与重叠子问题，解决复杂的优化问题。',
    level: '高级',
    category: '设计思想'
  },
  {
    id: 'graphs',
    title: '图论算法',
    description: 'BFS, DFS, 最短路径 (Dijkstra), 最小生成树。',
    level: '高级',
    category: '数据结构'
  },
  {
    id: 'greedy',
    title: '贪心算法',
    description: '每一步都采取局部最优解，理解其适用范围。',
    level: '中级',
    category: '设计思想'
  }
];
