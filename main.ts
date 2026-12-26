import { InMemoryCardStore } from "./src/store.ts";

const store = new InMemoryCardStore();

const indexHtml = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>Flashcards Deno</title></head>
<body>
<h1>Flashcards</h1>
<form id="add">
  <input id="front" placeholder="Pergunta" required />
  <input id="back" placeholder="Resposta" required />
  <button>Adicionar</button>
</form>
<ul id="list"></ul>
<script>
  const list = document.getElementById("list");
  async function render() {
    const res = await fetch("/api/cards");
    const cards = await res.json();
    list.innerHTML = "";
    for (const c of cards) {
      const li = document.createElement("li");
      li.textContent = c.front + " — " + c.back;
      const btn = document.createElement("button");
      btn.textContent = "Excluir";
      btn.onclick = async () => {
        await fetch("/api/cards/" + c.id, { method: "DELETE" });
        await render();
      };
      li.appendChild(btn);
      list.appendChild(li);
    }
  }
  document.getElementById("add").onsubmit = async (e) => {
    e.preventDefault();
    const front = document.getElementById("front").value;
    const back = document.getElementById("back").value;
    await fetch("/api/cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ front, back }),
    });
    await render();
  };
  render();
</script>
</body>
</html>`;

async function handle(req: Request): Promise<Response> {
  const url = new URL(req.url);
  if (req.method === "GET" && url.pathname === "/") {
    return new Response(indexHtml, { headers: { "content-type": "text/html" } });
  }
  if (req.method === "GET" && url.pathname === "/api/cards") {
    return Response.json(await store.list());
  }
  if (req.method === "POST" && url.pathname === "/api/cards") {
    const body = await req.json();
    const card = store.add(body.front, body.back);
    return Response.json(card, { status: 201 });
  }
  if (req.method === "DELETE" && url.pathname.startsWith("/api/cards/")) {
    const id = url.pathname.split("/").pop();
    const ok = store.remove(id as string);
    if (!ok) return new Response("não encontrado", { status: 404 });
    return new Response(null, { status: 204 });
  }
  return new Response("não encontrado", { status: 404 });
}

Deno.serve({ port: 8000 }, async (req) => handle(req));
console.log("deno-flashcards-m1000 rodando em http://localhost:8000");
