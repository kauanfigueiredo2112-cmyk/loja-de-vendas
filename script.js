const form = document.getElementById("formCadastro");

if(form){

form.addEventListener("submit", function(event){

event.preventDefault();

const nome = document.getElementById("nome").value;
const email = document.getElementById("email").value;
const senha = document.getElementById("senha").value;

const mensagem = document.getElementById("mensagem");

if(nome === "" || email === "" || senha === ""){

mensagem.textContent = "Preencha todos os campos!";
mensagem.style.color = "red";

}else{

mensagem.textContent = "Cadastro realizado com sucesso!";
mensagem.style.color = "lightgreen";

}

});

}