const apiKey = "dce3efc435524b6b991a9c845874ea44"; // sua chave da News API

async function buscarNoticias() {
  const termo = document.getElementById("pesquisa").value.trim();
  const resultado = document.getElementById("resultado");

  if (!termo) {
    resultado.innerHTML = "<p style='color:yellow'>⚠️ Digite um assunto!</p>";
    return;
  }

  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(termo)}&language=pt&pageSize=5&apiKey=${apiKey}`;

  try {
    const resp = await fetch(url);
    const dados = await resp.json();

    if (dados.status !== "ok") {
      resultado.innerHTML = `<p style="color:red">❌ Erro: ${dados.message}</p>`;
      return;
    }

    if (dados.articles.length === 0) {
      resultado.innerHTML = "<p style='color:orange'>😕 Nenhuma notícia encontrada.</p>";
      return;
    }

    resultado.innerHTML = dados.articles.map(noticia => `
      <div style="background:#fff; color:#000; margin:10px; padding:15px; border-radius:8px; text-align:left">
        <h2>${noticia.title}</h2>
        <p>${noticia.description || "Sem descrição"}</p>
        <a href="${noticia.url}" target="_blank">🔗 Leia mais</a>
      </div>
    `).join("");

  } catch (erro) {
    console.error("Erro:", erro);
    resultado.innerHTML = `<p style="color:red">⚠️ Erro ao buscar notícias.</p>`;
  }
}

// Conecta o botão ao evento
document.getElementById("buscar").addEventListener("click", buscarNoticias);
