export interface Card {
  id: string;
  front: string;
  back: string;
  createdAt: string;
}

export function validateCard(front: string, back: string): void {
  if (!front || front.trim().length === 0) {
    throw new Error("O campo 'front' (pergunta) é obrigatório.");
  }
  if (!back || back.trim().length === 0) {
    throw new Error("O campo 'back' (resposta) é obrigatório.");
  }
}

export function createCard(front: string, back: string): Card {
  validateCard(front, back);
  return {
    id: crypto.randomUUID(),
    front: front.trim(),
    back: back.trim(),
    createdAt: new Date().toISOString(),
  };
}
