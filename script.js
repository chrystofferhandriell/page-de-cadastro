// ======================================
// ARRAY
// ======================================
let usuarios = [];

// ======================================
// CADASTRAR
// ======================================
function cadastrarUsuario() {
  const nomeInput = document.getElementById("nome");
  const idadeInput = document.getElementById("idade");

  const nome = nomeInput.value.trim();
  const idade = Number(idadeInput.value);

  // VALIDAÇÃO
  if (nome === "") {
    alert("Digite um nome!");
    return;
  }

  if (isNaN(idade) || idade <= 0) {
    alert("Digite uma idade válida!");
    return;
  }

  // CRIA OBJETO
  const usuario = {
    nome,
    idade
  };

  // ADICIONA
  usuarios.push(usuario);

  // LIMPA INPUTS
  nomeInput.value = "";
  idadeInput.value = "";

  // ATUALIZA TELA
  renderUsuarios();
}

// ======================================
// LIMPAR LISTA
// ======================================
function limparUsuarios() {
  if (usuarios.length === 0) return;

  const confirmar = confirm("Tem certeza que deseja apagar todos os usuários?");

  if (confirmar) {
    usuarios = [];
    renderUsuarios();
  }
}

// ======================================
// RENDER
// ======================================
function renderUsuarios() {
  const lista = document.getElementById("listaUsuarios");
  const total = document.getElementById("totalUsuarios");

  if (!lista) return;

  lista.innerHTML = "";

  usuarios.forEach(user => {
    const div = document.createElement("div");
    div.className = "usuario";
    div.textContent = `Nome: ${user.nome} - Idade: ${user.idade}`;
    lista.appendChild(div);
  });

  if (total) {
    total.textContent = `Total: ${usuarios.length}`;
  }
}