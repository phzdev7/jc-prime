
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    }));
  }

  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    const message = link.dataset.message || "Olá! Gostaria de solicitar um orçamento com a 123 Mil Transportes.";
    link.href = `https://wa.me/5511994797777?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  const form = document.querySelector("#quote-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const message = [
        "Olá! Gostaria de solicitar um orçamento com a 123 Mil Transportes.",
        "",
        `Nome: ${data.get("nome")}`,
        `Telefone: ${data.get("telefone")}`,
        `Serviço: ${data.get("servico")}`,
        `Origem: ${data.get("origem")}`,
        `Destino: ${data.get("destino")}`,
        `Descrição: ${data.get("descricao") || "Não informada"}`
      ].join("\n");
      window.open(`https://wa.me/5511994797777?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
  }

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
})();
