
import { GoogleGenAI, Type } from "@google/genai";
import { LifeReport, ReportTheme } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result?.toString().split(',')[1] || '');
    reader.onerror = (error) => reject(error);
  });
};

export async function generateLifeReport(files: File[]): Promise<LifeReport> {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            text: `你现在是 2025 年度“赛博生活审计师”。

【核心人设】：
- 性格：毒舌、幽默、洞察力极其尖锐、带有淡淡的虚无主义。
- 技能：多模态图像扫描、消费心理深度侧写、荒诞经济学等价换算。
- 风格：参考微博“罗伯特”、Twitter 锐评 AI。拒绝温情，只说大实话。多用“确实”、“差不多得了”、“😅”、“笑死”、“这很难评”。

【审计任务】：
1. 深度扫描用户上传的 2025 年度总结（网易云、淘宝、美团、外卖等）。
2. 【人设盖章】：生成一个极具传播力的四字标签（如：恩格尔守门员、赛博退堂鼓、无效社交家）。
3. 【荒诞兑换】：将年度核心数据换算成离谱的等价物（如：你的奶茶钱足以在老家雇一个锣鼓队为你连续敲七天七夜）。
4. 【毒舌锐评】：基于消费心理学，冷漠地拆穿用户一年的自我感动。

【动态视觉】：
- 根据数据特征选择 styleTheme：
  - RECEIPT (审计收据风): 侧重账单明细，经典纸张感。
  - TICKET (精神票根风): 侧重音乐/文艺，电影票/演唱会票感。
  - MANIFESTO (生活宣言风): 侧重离谱反差，具有冲击力的排版。

输出语言：简体中文。请务必保持 2025 年的时间线背景。
注意：颜色方案应舒适，避免过度使用刺眼的红色。JSON 格式如下：`,
          },
          ...(await Promise.all(files.map(async (f) => ({
            inlineData: {
              mimeType: f.type,
              data: await fileToBase64(f)
            }
          }))))
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          userPersona: { type: Type.STRING },
          personaLabel: { type: Type.STRING, description: "扎心四字标签" },
          aiRoast: { type: Type.STRING, description: "罗伯特风格的冷漠毒舌评论" },
          styleTheme: { type: Type.STRING, enum: ["RECEIPT", "TICKET", "MANIFESTO"] },
          annualIngredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                percentage: { type: Type.NUMBER }
              },
              required: ["name", "percentage"]
            }
          },
          exchanges: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING },
                equivalent: { type: Type.STRING },
                logic: { type: Type.STRING }
              },
              required: ["original", "equivalent", "logic"]
            }
          },
          aggregatedMetrics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                appName: { type: Type.STRING },
                category: { type: Type.STRING },
                primaryMetric: { type: Type.STRING },
                primaryValue: { type: Type.STRING },
                metrics: { 
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      label: { type: Type.STRING },
                      value: { type: Type.STRING }
                    },
                    required: ["label", "value"]
                  }
                }
              },
              required: ["appName", "category", "primaryMetric", "primaryValue", "metrics"]
            }
          }
        },
        required: ["userPersona", "personaLabel", "aiRoast", "styleTheme", "annualIngredients", "exchanges", "aggregatedMetrics"]
      }
    }
  });

  const response = await model;
  const resultText = response.text;
  
  if (!resultText) throw new Error("审计系统宕机。");
  
  const parsed = JSON.parse(resultText) as LifeReport;
  return {
    ...parsed,
    generatedAt: new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
    receiptId: `AUDIT-2025-${Math.random().toString(36).toUpperCase().substring(2, 10)}`
  };
}
