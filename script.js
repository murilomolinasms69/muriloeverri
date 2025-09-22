let contadorId = 0;

function atualizarContadores() {
  document.querySelectorAll(".coluna").forEach(coluna => {
    const qtd = coluna.querySelectorAll(".item").length;
    coluna.querySelector(".contador").textContent = qtd;
  });
}

function criarTarefa(texto) {
  const item = document.createElement("div");
  item.classList.add("item");
  item.setAttribute("draggable", "true");
  item.id = "item-" + contadorId++;
  item.textContent = texto;

  item.addEventListener("dragstart", evento => {
    evento.dataTransfer.setData("text/plain", item.id);
  });

  return item;
}

document.querySelectorAll(".dropzone").forEach(dropzone => {
  dropzone.addEventListener("dragover", evento => {
    evento.preventDefault();
  });

  dropzone.addEventListener("drop", evento => {
    evento.preventDefault();
    const idItem = evento.dataTransfer.getData("text/plain");
    const itemArrastado = document.getElementById(idItem);
    dropzone.appendChild(itemArrastado);
    atualizarContadores();
  });
});

document.getElementById("addTarefa").addEventListener("click", () => {
  const input = document.getElementById("tarefaInput");
  const texto = input.value.trim();

  if (texto !== "") {
    const novaColuna = document.querySelector("#nova .dropzone");
    novaColuna.appendChild(criarTarefa(texto));
    atualizarContadores();
    input.value = "";
  } else {
    alert("Digite um nome para a tarefa!");
  }
});

atualizarContadores();
