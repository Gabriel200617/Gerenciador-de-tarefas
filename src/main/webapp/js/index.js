input = document.getElementById("Item");
ul = document.getElementById("ul");
btnAdd = document.getElementById("btn-adicionar");
btnRemo = document.getElementById("btn-remover");
liAtiva = document.getElementsByClassName("li.selecionado");

let contador = 1;

function adicionarItem() {
    let textnovo = input.value;
    if(textnovo == ""){
        alert("Por favor, informe um item !!");
        return;
    }

    const novaLi = document.createElement("li");
    
    novaLi.innerText = contador +" - " + textnovo;

    ul.appendChild(novaLi);

    input.value = "";
    contador++;
}

function removerItem(){
    let contatordimin = 1;
    if(liAtiva){
        liAtiva.remove(); // Forma moderna de remover o elemento
        liAtiva = null;
        contador-=contatordimin;
    }
}

ul.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        liAtiva = event.target; 
        const itemAnterior = document.querySelector('li.selecionado');
        if (itemAnterior) {
            itemAnterior.classList.remove('selecionado');
        }else{
        event.target.classList.add('selecionado');
        }
        
    }
});

btnAdd.addEventListener("click", adicionarItem);
btnRemo.addEventListener("click",removerItem);