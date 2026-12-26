# Flashcards com Deno

Projeto de portfólio: um pequeno aplicativo de flashcards usando o Deno e o padrão `InMemoryCardStore`. Possui:

- API REST (`/api/cards`) para listar, criar (POST) e excluir (DELETE) cards.
- Interface web simples (`/`) para adicionar cards visualmente e ver a lista.

## Tecnologias

- **Deno** — runtime JavaScript/TypeScript sem dependências externas (usa apenas `Deno.serve`).
- **ES modules** — padrão moderno do TypeScript, importações via `https://deno.land/std/...`.
- **Testes unitários** — com o módulo `deno.land/std/assert`.

## Como rodar

```bash
deno task start   # roda o servidor em http://localhost:8000
deno task dev     # recarrega ao mudar arquivos
deno task test    # executa os testes unitários
```

## Endpoints

| Método | Endpoint                | Descrição                              |
|--------|-------------------------|----------------------------------------|
| GET    | `/`                     | Interface HTML de gerenciamento        |
| GET    | `/api/cards`            | Lista todos os cards como JSON         |
| POST   | `/api/cards`            | Cria um novo card (JSON)               |
| DELETE | `/api/cards/:id`        | Remove um card pelo ID                 |

## Desenvolvimento

- `src/card.ts` – interface `Card` e funções de validação.
- `src/store.ts` – `InMemoryCardStore` com `list`, `add`, `remove`, `count`.
- `main.ts` – servidor HTTP que expõe as rotas e serve a UI.
- `tests/card_test.ts` – testes unitários de criação e validação de card.

## Licença

Para portfólio.
