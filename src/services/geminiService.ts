import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAlgorithmExplanation(topic: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `请用中文详细解释算法设计中的“${topic}”概念。包括：
    1. 基本定义
    2. 核心思想
    3. 常见应用场景
    4. 学习建议
    5. 一个简单的伪代码示例
    
    请使用 Markdown 格式。`,
  });
  return response.text;
}

export async function getPracticeProblem(topic: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `请为学习“${topic}”的用户提供一个练习题。
    包括题目描述、输入输出样例和解题思路提示。
    请使用 Markdown 格式。`,
  });
  return response.text;
}
