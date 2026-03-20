const botao = document.getElementById('botao')
const lista = document.getElementById('lista')
const input = document.getElementById('inputtd')

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []

mostrarTarefa()

if (!Array.isArray(tarefas)) {
    tarefas = [];
}

function cadastrarTarefa() {
    var tarefaNova = input.value 

    
    if(tarefaNova === ''){
        alert('Preencha o Campo!!!!!')
        input.focus()
        return;
    }
    
    tarefas.push(tarefaNova)
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
        
    console.log(tarefas)
    console.log(tarefaNova)

    mostrarTarefa()
    input.value = ''
    }


function mostrarTarefa(){
    lista.textContent = ''
    
    tarefas.forEach((objeto, index) => {
        var li = document.createElement('li')
        var dlt = document.createElement('button')

        dlt.textContent = 'Deletar'
        dlt.onclick = () => deletarTarefa(index, 1)
        li.textContent = objeto


        li.appendChild(dlt)
        lista.appendChild(li)

    });
}



function deletarTarefa(index) {
    tarefas.splice(index, 1)
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
    console.log(tarefas)
    mostrarTarefa()
}