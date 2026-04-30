const form = document.querySelector('#post-form');
const imputTitle = document.getElementById('input-title');
const imputconteudo = document.getElementById('input-body');
const btnGet = document.getElementById('btn-get'); // Corrigido de 'bnt' para 'btn'
const postList = document.getElementById('post-list');
const responsePostagem = document.getElementById('response-post');

let pagina = 1;
const limite = 5;
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// --- PARTE 1: ENVIAR POST ---
form.addEventListener('submit', async function(e) {
    e.preventDefault();

    const novoPostagem = { 
        title: imputTitle.value,
        body: imputconteudo.value,
        userId: 1
    };

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoPostagem)
    });

    const retornoAPI = await response.json();
    
    // Exibe o JSON formatado na tela (Corrigido para textContent)
    responsePostagem.textContent = JSON.stringify(retornoAPI, null, 2);

    // Reseta o formulário após o envio
    form.reset();
});

// --- PARTE 2: BUSCAR POSTS (GET) ---
async function buscarPosts() {
    // Corrigido: Agora usando CRASE (tecla ao lado do P) para a URL funcionar
    const reponse = await fetch(`${API_URL}?_page=${pagina}&_limit=${limite}`);
    const dados = await reponse.json();

    // Limpa a lista antes de adicionar os novos itens
    postList.innerHTML = "";
    
    dados.forEach(post => {
        const li = document.createElement('li');
        li.textContent = post.title;
        postList.appendChild(li);
    });
}

// Corrigido de 'clik' para 'click'
btnGet.addEventListener('click', buscarPosts);

// Funções de Paginação
function proximaPagina() {
    pagina++;
    buscarPosts();
}

function paginaAnterior() {
    if (pagina > 1) {
        pagina--;
        buscarPosts();
    }
}