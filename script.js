const form = document.getElementById("form");

form.addEventListener("submit",function(e){
    e.preventDefault();
    const inputNome = document.getElementById("nome").value;
    const inputContato = document.getElementById("telefone").value;
    let corpo = document.querySelector("tbody");
    
    linha = document.createElement("tr");
    celulaNome = document.createElement("td")
    celulaContato = document.createElement("td")
    
    celulaNome.textContent = inputNome;
    celulaContato.textContent = inputContato;

    linha.appendChild(celulaNome);
    linha.appendChild(celulaContato);

    corpo.appendChild(linha);
    

   form.reset();


    

})