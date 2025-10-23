let amigos = [];

function adicionar(){
    let novoNome = document.getElementById("nome-amigo").value;
    if (amigos.includes(novoNome)){
        alert("nome já está na lista, adicione um sobrenome")
        return
    } else if(novoNome == ""){
        alert("nome inválido")
        return
    } else if(novoNome == " "){
        alert("nome inválido")
        return
    }
    amigos.push(novoNome);
    let lista = document.getElementById("lista-amigos");
    
    if(lista.textContent == ""){
        lista.textContent = novoNome
    }else{
        lista.textContent = lista.textContent + ", " + novoNome
    }
}

function sortear(){
    if (amigos.length < 4){
        alert("numero de participantes insuficiente(minimo 4)")
        return
    }
    embaralha(amigos)
    let resultado = document.getElementById("lista-sorteio");

    for (let i = 0; i < amigos.length; i++){
        if(i == amigos.length - 1){
            resultado.innerHTML = resultado.innerHTML + amigos [i] + "->" + amigos[0] + "<br>"
        }else{
            resultado.innerHTML = resultado.innerHTML + amigos [i] + "->" + amigos[i + 1] + "<br>"
        }
    }


}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}


function reiniciar(){
    amigos = [];
    lista = document.getElementById("lista-amigos");
    lista.innerHTML = ""
    resultado = document.getElementById("lista-sorteio");
    resultado.innerHTML = ""
}

function correcoes(){
    if (amigos.includes(novoNome)){
        alert("nome já está na lista, adicione um sobrenome")
        return
    }
}