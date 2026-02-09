let count = 0;

/*llama a un elemento*/
const numero = document.getElementById("numero");
const boton = document.getElementById("btn");


boton.addEventListener("click", () => {

    // si ya llegó a 50, reinicia
    if (count >= 50) {
        count = 0;
        numero.textContent = count;
        return;
    }

    // while para contar hasta 50
    while (count < 50) {
        count++;
        numero.textContent = count;
        break; // evita que el while se ejecute todo de una vez
    }
});
