let estado = 0;

function mudarSemaforo() {
    let vermelho = document.getElementById("vermelho");
    let amarelo = document.getElementById("amarelo");
    let verde = document.getElementById("verde");

    // apagar todas as luzes
    vermelho.classList.remove("ativo");
    amarelo.classList.remove("ativo");
    verde.classList.remove("ativo");

    // alternar estados
    if (estado === 0) {
        vermelho.classList.add("ativo");
    } 
    else if (estado === 1) {
        verde.classList.add("ativo");
    } 
    else if (estado === 2) {
        amarelo.classList.add("ativo");
    }

    estado = (estado + 1) % 3;
}

// muda a cada 2 segundos
setInterval(mudarSemaforo, 2000);

// inicia imediatamente
mudarSemaforo();