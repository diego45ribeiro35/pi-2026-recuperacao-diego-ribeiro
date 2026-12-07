document.addEventListener("DOMContentLoaded", function () {
    const fotos = document.querySelectorAll(".slide");
    const anterior = document.getElementById("anterior");
    const proximo = document.getElementById("proximo");

    let atual = 0;

    if (fotos.length === 0) return;

    function mostrarFoto() {
        fotos.forEach(function (foto, indice) {
            foto.hidden = indice !== atual;
        });
    }

    if (proximo) {
        proximo.addEventListener("click", function () {
            atual = (atual + 1) % fotos.length;
            mostrarFoto();
        });
    }

    if (anterior) {
        anterior.addEventListener("click", function () {
            atual = (atual - 1 + fotos.length) % fotos.length;
            mostrarFoto();
        });
    }

    mostrarFoto();
});
