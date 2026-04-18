async function carregarMensagem() {

  const resposta = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": "Bearer SUA_API_KEY",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: "Crie uma mensagem bíblica com versículo e reflexão curta"
        }
      ]
    })
  });

  const dados = await resposta.json();

  document.getElementById("mensagem").innerText =
    dados.choices[0].message.content;
}