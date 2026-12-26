import { Card, createCard } from "./card.ts";

export class InMemoryCardStore {
  private cards = new Map<string, Card>();

  list(): Card[] {
    return [...this.cards.values()];
  }

  get(id: string): Card | undefined {
    return this.cards.get(id);
  }

  add(front: string, back: string): Card {
    const card = createCard(front, back);
    this.cards.set(card.id, card);
    return card;
  }

  remove(id: string): boolean {
    return this.cards.delete(id);
  }

  count(): number {
    return this.cards.size;
  }
}
