
import { GoogleGenAI } from "@google/genai";
import { QUESTIONS } from "./constants";
import { UserAnswers } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSkinAnalysis(answers: UserAnswers): Promise<string> {
  const model = "gemini-3-flash-preview";
  
  const analysisData = Object.entries(answers).map(([id, optionId]) => {
    const question = QUESTIONS.find(q => q.id === parseInt(id));
    const option = question?.options.find(o => o.id === optionId);
    return `Questão: ${question?.text} - Resposta: ${option?.text}`;
  }).join("\n");

  const prompt = `
    Você é um especialista em saúde estética integrativa e fisiologia da pele. Gere um "VEREDITO" de apenas UMA FRASE CURTA E IMPACTANTE.
    
    Respostas do usuário:
    ${analysisData}

    Regras de Ouro:
    1. FOCO: Melhora real da textura, suavização visual e recuperação da firmeza cutânea.
    2. PROIBIÇÃO ABSOLUTA: Não use termos como "extermínio", "fim da celulite", "cura milagrosa" ou "100% garantido".
    3. IMPACTO ÉTICO: Use uma linguagem que mostre autoridade e acolhimento. Aponte a causa (Ex: "A estagnação circulatória é o que mais impacta sua pele hoje") e a solução possível.
    4. Chamada: Termine convidando para o protocolo de renovação abaixo.

    Exemplo: "Sua textura atual reflete uma sobrecarga inflamatória no tecido, mas com os estímulos certos é possível suavizar profundamente essa aparência; veja seu protocolo de renovação abaixo."
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text || "Sua pele demonstra sinais de retenção que impactam na textura visual, mas ajustes focados em circulação podem trazer muito mais firmeza e suavidade; confira o protocolo abaixo.";
  } catch (error) {
    return "Sua pele demonstra sinais de retenção que impactam na textura visual, mas ajustes focados em circulação podem trazer muito mais firmeza e suavidade; confira o protocolo abaixo.";
  }
}
