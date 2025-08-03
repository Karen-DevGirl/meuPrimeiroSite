
/*1) De onde virá o evento (o objeto: corredor)
2) Qual evento deve ouvir (o evento: barulho da aniversariante chegando)
3) O que fazer quando o evento acontecer (a função: avisar o pessoal)
dequemviráoevento.addeventlistener("qualevento", oquefazerquandoacontecer);
*/
document.getElementById("botaoEnviar").addEventListener("click", validaFormulario)

/* Como escrevemos uma função
  function nome da função(){
    o que a função deve fazer, código que deve ser executado
  }*/

function validaFormulario(){
  /*Se os campos de nome e e-mail estiverem preeenchidos, envie os dados
    Senão peça a usuária que preencha o nome e e-mail*/
  
  /**/
  if(document.getElementById("nomeUsuaria").value != "" && document.getElementById("emailUsuaria").value != "" && document.getElementById("telefoneUsuaria").value != ""){
    /*document.getElementById("formulario").submit();*/
    alert("Obrigado por se cadastrar! Você recebrá em breve novidades no e-mail informado.");
  }else{
    alert("Por favor, preencha os campos nome, e-mail e telefone!")
  }
}