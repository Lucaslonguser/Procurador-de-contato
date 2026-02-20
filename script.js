const button = document.querySelector('button');
const select = document.querySelector('#meuSelect');
const form = document.querySelector('form');
const clear = document.querySelector('.clear')
let intervaloId = null;


const contatos = [
  {nome: "Lucas", numero: "(11) 9999-9999"},
  {nome: "Pietro", numero: "(11) 9999-9998"},
  {nome: "Kaic", numero: "(11) 9999-9997"},
  {nome: "Kibi", numero: "(11) 9999-9996"},
  {nome: "Nicolas", numero: "(11) 9999-9995"},
  {nome: "Vine careca", numero: "(11) 9999-9994"},
  {nome: "Big", numero: "(11) 9999-9993"},
  {nome: "Marcelo", numero: "(11) 9999-9992"},
  {nome: "Thais", numero: "(11) 9999-9991"}
]



  form.addEventListener('submit', function(event) {

    document.querySelector('.qtdContato').innerHTML = "";
  document.querySelector(".todos").innerHTML = "";
  document.querySelector(".contagem").innerHTML = "";
  
  event.preventDefault(); 

  const input = document.querySelector('input');
  const p = document.querySelector('.procurar');
  let encontrado = false;

  for(let i = 0; i < contatos.length; i++) {
    if(input.value.trim().toLowerCase() === contatos[i].nome.toLocaleLowerCase()) {
      p.innerHTML = contatos[i].nome + " - " + contatos[i].numero + "<br>";
      encontrado = true;
      break
    }
  }

  if(!encontrado) {
    p.innerHTML = "Esse contato não existe"
  }

  if(input.value.trim() == "") {
    p.innerHTML = "Digite um contato";
  }

})

clear.addEventListener('click', function() {
  document.querySelector(".procurar").innerHTML = "";
  document.querySelector(".todos").innerHTML = "";
  document.querySelector(".contagem").innerHTML = "";
  document.querySelector('.qtdContato').innerHTML = "";
})

function todosOsContatos() {
  const p = document.querySelector('.todos');
  const qtdContatos = document.querySelector('.qtdContato')

  for(let i = 0; i < contatos.length; i++) {
    p.innerHTML += contatos[i].nome + " - " + contatos[i].numero + "<br>";
    qtdContatos.innerHTML = 'Quantidade de contatos: ' + contatos.length;
  }
}

function contagemRegressiva() {
  if (intervaloId) clearInterval(intervaloId);

  let i = 5;
  const pContagem = document.querySelector(".contagem");

  intervaloId = setInterval(() => {
    pContagem.innerHTML = i;
    i--;

    if (i < 0) {
      clearInterval(intervaloId);
  document.querySelector(".procurar").innerHTML = "";
  document.querySelector(".todos").innerHTML = "";
      intervaloId = null;
      pContagem.innerHTML = "";
      todosOsContatos();
    }
  }, 1000);
}



select.addEventListener('change', function(){

  document.querySelector(".procurar").innerHTML = "";
  document.querySelector(".todos").innerHTML = "";
  document.querySelector(".contagem").innerHTML = "";
    document.querySelector('.qtdContato').innerHTML = "";

 const modo = select.value

  switch (modo) {
    case "1":
        clearInterval(intervaloId)
      break;

    case "2":
      clearInterval(intervaloId)
      todosOsContatos()
      break;

    case "3":
      contagemRegressiva()
      break;
    default:
      break;
  }
})
