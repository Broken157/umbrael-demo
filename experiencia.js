(() => {
  const form = document.querySelector("#commands");
  const input = document.querySelector("#command");
  const result = document.querySelector("#assistant-result");
  const confirm = document.querySelector("#assistant-confirm");
  let pending = null;

  function run() {
    const command = input.value.trim();
    const normalized = command.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    pending = null;
    if (/bateria|carga/.test(normalized)) {
      result.textContent = "Bateria simulada: 78%. A consulta é local.";
    } else if (/chatgpt/.test(normalized)) {
      pending = "ChatGPT";
      result.textContent = "Você confirma a abertura do ChatGPT?";
    } else if (/google|pesquis|busc/.test(normalized)) {
      const query = command.replace(/^(?:pesquise|pesquisar|busque|buscar)?\s*(?:(?:no|na)\s+)?(?:Google\s*)?(?:(?:por|sobre)\s+)?/i, "").trim();
      if (query) {
        pending = "Pesquisa Google";
        result.textContent = "Você confirma a pesquisa por “" + query + "”?";
      } else {
        result.textContent = "Informe o que quer pesquisar.";
      }
    } else {
      result.textContent = "Comando fora da simulação. Experimente bateria, pesquisa Google ou abrir o ChatGPT.";
    }
    confirm.hidden = !pending;
  }

  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  document.querySelectorAll("[data-command]").forEach((button) => {
    button.addEventListener("click", () => { input.value = button.dataset.command; run(); });
  });
  document.querySelector("#allow-action").addEventListener("click", () => {
    if (!pending) return;
    result.textContent = "Encaminhamento simulado: " + pending + ".";
    pending = null;
    confirm.hidden = true;
    input.focus();
  });
  document.querySelector("#cancel-action").addEventListener("click", () => {
    pending = null;
    confirm.hidden = true;
    result.textContent = "Ação cancelada.";
    input.focus();
  });
})();
