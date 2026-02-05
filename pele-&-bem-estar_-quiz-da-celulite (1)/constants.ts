
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Como você descreveria sua rotina de movimento físico?",
    icon: "🏃‍♀️",
    description: "A falta de movimento prejudica a circulação, um dos fatores primordiais no surgimento da celulite.",
    options: [
      { id: "a", text: "Sou bastante ativa(o), pratico exercícios regularmente.", weight: 3 },
      { id: "b", text: "Me movimento às vezes, mas gostaria de ser mais constante.", weight: 2 },
      { id: "c", text: "No momento, minha rotina está mais sedentária.", weight: 1 }
    ]
  },
  {
    id: 2,
    text: "Qual é a sua relação diária com o consumo de água?",
    icon: "💧",
    description: "A hidratação ajuda a eliminar toxinas e melhora o aspecto 'casca de laranja' da pele.",
    options: [
      { id: "a", text: "Bebo mais de 2 litros de água todos os dias.", weight: 3 },
      { id: "b", text: "Bebo água, mas esqueço com frequência de manter o ritmo.", weight: 2 },
      { id: "c", text: "Quase não bebo água pura ao longo do dia.", weight: 1 }
    ]
  },
  {
    id: 3,
    text: "Quanto tempo você passa sentada(o) ou na mesma posição?",
    icon: "🪑",
    description: "Ficar muito tempo parada dificulta a drenagem natural das pernas e glúteos.",
    options: [
      { id: "a", text: "Pouco tempo, estou sempre mudando de posição ou caminhando.", weight: 3 },
      { id: "b", text: "Passo boa parte do dia sentada(o), mas tento fazer pausas.", weight: 2 },
      { id: "c", text: "Passo quase o dia todo na mesma posição (trabalho/estudos).", weight: 1 }
    ]
  },
  {
    id: 4,
    text: "Como você avalia a presença de alimentos naturais no seu prato?",
    icon: "🥗",
    description: "Alimentos inflamatórios (açúcar/gordura) são os maiores 'combustíveis' da celulite.",
    options: [
      { id: "a", text: "Minha base alimentar é composta por vegetais, frutas e grãos.", weight: 3 },
      { id: "b", text: "Tento equilibrar, mas consumo processados com frequência.", weight: 2 },
      { id: "c", text: "Minha alimentação tem muitos ultraprocessados e açúcares.", weight: 1 }
    ]
  },
  {
    id: 5,
    text: "Você costuma dedicar algum tempo para o autocuidado com a pele do corpo?",
    icon: "🧴",
    description: "Estimular a pele com hidratação e massagem ajuda a quebrar o ciclo de estagnação linfática.",
    options: [
      { id: "a", text: "Sim, hidrato e cuido da pele diariamente.", weight: 3 },
      { id: "b", text: "Apenas de vez em quando, quando lembro.", weight: 2 },
      { id: "c", text: "Não tenho o hábito de cuidar da pele do corpo.", weight: 1 }
    ]
  },
  {
    id: 6,
    text: "Qual é o seu nível de interesse em reduzir a celulite de forma consciente?",
    icon: "✨",
    description: "O compromisso com hábitos reais é o que traz resultados duradouros na textura da pele.",
    options: [
      { id: "a", text: "Estou muito motivada(o) a aprender e aplicar mudanças reais.", weight: 3 },
      { id: "b", text: "Tenho curiosidade, mas busco algo simples de seguir.", weight: 2 },
      { id: "c", text: "Apenas gostaria de saber mais por enquanto.", weight: 1 }
    ]
  },
  {
    id: 7,
    text: "Como você percebe o consumo de sal e condimentos no seu dia?",
    icon: "🧂",
    description: "O excesso de sódio causa retenção hídrica, tornando a celulite muito mais aparente.",
    options: [
      { id: "a", text: "Uso pouco sal e prefiro temperos naturais.", weight: 3 },
      { id: "b", text: "Uso moderadamente, mas gosto de comidas bem temperadas.", weight: 2 },
      { id: "c", text: "Consumo muito sal e alimentos industrializados salgados.", weight: 1 }
    ]
  }
];
