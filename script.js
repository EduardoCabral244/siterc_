let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

let editandoIndex = null;

function salvarCliente(){

  let nome = document.getElementById("nome").value;

  let observacao = document.getElementById("observacao").value;

  if(nome === ""){
    alert("Digite o nome");
    return;
  }

  let data = new Date();

  let dataFormatada =
    data.toLocaleDateString("pt-BR") +
    " às " +
    data.toLocaleTimeString("pt-BR");

  let cliente = {
    nome,
    observacao,
    data:dataFormatada
  };

  if(editandoIndex !== null){

    clientes[editandoIndex] = cliente;

    editandoIndex = null;

  }else{

    

clientes.push(cliente);

clientes.sort((a, b) => {
  return a.nome.localeCompare(b.nome, "pt-BR");
});


  }

  localStorage.setItem(
    "clientes",
    JSON.stringify(clientes)
  );

  limparCampos();

function limparCampos(){

  document.getElementById("nome").value = "";

  document.getElementById("observacao").value = "";

  document.getElementById("pesquisa").value = "";

}




  mostrarClientes();
  lista.sort((a, b) => {
  return a.nome.localeCompare(b.nome, "pt-BR");
});
}








function mostrarClientes(lista = clientes){

  let listaClientes =
    document.getElementById("listaClientes");

  listaClientes.innerHTML = "";

  lista.forEach((cliente, index) => {

    listaClientes.innerHTML += `
      <div class="cliente">

        <h3>${cliente.nome}</h3>

        <div class="data">
          ${cliente.data}
        </div>

        <div class="observacao">
          ${cliente.observacao}
        </div>

        <button
          class="editar"
          onclick="editarCliente(${index})"
        >
          Editar
        </button>

        <button
          class="excluir"
          onclick="excluirCliente(${index})"
        >
          Excluir
        </button>

      </div>
    `;
  });
}

function editarCliente(index){

  let cliente = clientes[index];

  document.getElementById("nome").value =
    cliente.nome;

  document.getElementById("observacao").value =
    cliente.observacao;

  editandoIndex = index;
}

function excluirCliente(index){

  clientes.splice(index, 1);

  localStorage.setItem(
    "clientes",
    JSON.stringify(clientes)
  );

  mostrarClientes();
}

function pesquisarCliente(){

  let pesquisa =
    document.getElementById("pesquisa")
    .value
    .toLowerCase();

  let filtrados = clientes.filter(cliente =>
    cliente.nome.toLowerCase()
    .includes(pesquisa)
  );

  mostrarClientes(filtrados);
}

function limparCampos(){

  document.getElementById("nome").value = "";

  document.getElementById("observacao").value = "";
}

document
.getElementById("toggleTema")
.onclick = function(){

  document.body.classList.toggle("claro");

};















mostrarClientes();

let indexParaExcluir = null;

function excluirCliente(index){

  indexParaExcluir = index;

  document.getElementById("modalExcluir")
    .style.display = "flex";
}











function fecharModal(){

  document.getElementById("modalExcluir")
    .style.display = "none";
}

function confirmarExclusao(){

  clientes.splice(indexParaExcluir, 1);

  localStorage.setItem(
    "clientes",
    JSON.stringify(clientes)
  );

  mostrarClientes();

  fecharModal();
}''