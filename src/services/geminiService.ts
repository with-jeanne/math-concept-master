import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || "" });

export async function getMathConceptSummary(concept: string) {
  const model = "gemini-2.0-flash";
  
  const systemInstruction = `당신은 수학 교육 전문가입니다. 사용자가 선택한 수학 단원(개념)에 대해 해당 과정에서 배우는 핵심 내용만 한국어로 명확하고 친절하게 요약해 주세요.
1. **학습 목표**: 이 단원에서 무엇을 배우는지 한 문장으로 정의합니다.
2. **핵심 내용 요약**: 해당 과정에서 다루는 주요 개념과 원리를 핵심만 짚어 설명합니다.
3. **주요 공식**: 반드시 알아야 할 공식이 있다면 LaTeX 형식으로 작성합니다.
4. **이것만은 꼭!**: 학생들이 가장 어려워하거나 반드시 기억해야 할 포인트를 하나 제시합니다.
5. **실생활 활용**: 이 내용이 실생활에서 어떻게 쓰이는지 짧은 예시를 듭니다.
출력은 마크다운(Markdown) 형식을 사용하세요. 수식은 $...$ 또는 $$...$$ 형식을 사용하세요.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: `개념: ${concept}` }] }],
      config: { systemInstruction, temperature: 0.7 },
    });
    return response.text || "결과를 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("수학 개념을 정리하는 중 오류가 발생했습니다.");
  }
}