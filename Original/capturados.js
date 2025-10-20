var misNumeros = JSON.parse(localStorage.getItem("misNumeros")) || [];

// === Genera 4 Pokémon aleatorios y los guarda ===
function Aleatorios() {
    console.log("----------------------------------");

    let nuevos = "";
    for (let i = 0; i < 4; i++) {
        let num = Math.floor(Math.random() * pokemones.length) + 1;

        // Verificar si ya existe
        let existe = misNumeros.includes(num);

        if (!existe) {
            misNumeros.push(num);
            localStorage.setItem("misNumeros", JSON.stringify(misNumeros));
        }

        // Mostrar los 4 generados
        nuevos += `
            <div class="c-lista-pokemon c-un_aleatorio">
                <p>${num}</p>
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${num}.png" 
                     alt="${pokemones[num - 1].name}" width="60" height="60">
                <p>${pokemones[num - 1].name}</p>
            </div>`;
    }

    document.getElementById("nuevos").innerHTML = nuevos;
    document.getElementById("contador").textContent = `${misNumeros.length} / ${totalPokes}`;

    // Actualizar la lista principal
    mostrarCapturados();
}

// === Muestra solo los Pokémon guardados en localStorage ===
function mostrarCapturados() {
    const seccion = document.getElementById("lista-capturados");
    seccion.innerHTML = "";

    if (misNumeros.length === 0) {
        seccion.innerHTML = "<p>No has capturado ningún Pokémon aún.</p>";
        return;
    }

    misNumeros.forEach(num => {
        const poke = pokemones[num - 1];
        const card = document.createElement("div");
        card.classList.add("c-unpoke", "c-mios-pokemon");
        card.innerHTML = `
            <div onclick="Detalle('${num}')">
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${num}.png" 
                     width="auto" height="45" loading="lazy" alt="${poke.name}">
                <p>${poke.name}</p>
            </div>`;
        seccion.appendChild(card);
    });
}

// === Vista principal de la sección Capturados ===
function Capturados() {
    const root = document.getElementById("root");
    root.innerHTML = "";

    // Contador
    const contador = document.createElement("p");
    contador.id = "contador";
    contador.textContent = `${misNumeros.length} / ${totalPokes}`;

    // Botón para generar 4 nuevos
    const boton = document.createElement("button");
    boton.textContent = "4 nuevos";
    boton.addEventListener("click", Aleatorios);

    // Contenedor para los 4 nuevos
    const nuevos = document.createElement("section");
    nuevos.classList.add("c-lista");
    nuevos.id = "nuevos";

    // Contenedor para todos los capturados
    const listaCapturados = document.createElement("section");
    listaCapturados.classList.add("c-lista");
    listaCapturados.id = "lista-capturados";

    // Añadir al DOM
    root.appendChild(contador);
    root.appendChild(boton);
    root.appendChild(nuevos);
    root.appendChild(listaCapturados);

    // Mostrar los guardados actuales
    mostrarCapturados();
}