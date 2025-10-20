function toggleFavorito(paramid, paramname) {
  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
  let existe = favoritos.some(p => p.name.toLowerCase() === paramname.toLowerCase());
  let esFavorito = false;

  if (existe) {
    favoritos = favoritos.filter(poke => poke.name.toLowerCase() !== paramname.toLowerCase());
  } else {
    favoritos.push({
      name: paramname,
      url: `https://pokeapi.co/api/v2/pokemon/${paramid}/`
    });
    esFavorito = true;
  }

  localStorage.setItem("favoritos", JSON.stringify(favoritos));

  const boton = document.querySelector(`#corazon-${paramid}`);
  if (boton) boton.textContent = esFavorito ? "❤️" : "🤍";
}

// =========================
// 📜 DETALLE DE POKÉMON
// =========================
async function Detalle(parametro) {
  const root = document.getElementById("root");
  root.innerHTML = "<p>Cargando...</p>";

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${parametro}`);
    const data = await res.json();

    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    const esFavorito = favoritos.some(p => p.name.toLowerCase() === data.name.toLowerCase());

    const tipoPoke = data.types.map(t => `<span>${t.type.name}</span>`).join(" ");

    root.innerHTML = `
      <section class="c-detalle">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png"
             alt="${data.name}" height="120">
        <p><strong>${data.name}</strong></p>
        <p>ID: ${data.id}</p>
        <p>Tipos: ${tipoPoke}</p>
        <p>Altura: ${data.height / 10} m</p>
        <p>Peso: ${data.weight / 10} kg</p>
        <p>HP: ${data.stats[0].base_stat}</p>
        <p>Velocidad: ${data.stats[5].base_stat}</p>
        <p>Ataque: ${data.stats[1].base_stat} / Defensa: ${data.stats[2].base_stat}</p>
        <p>Ataque Esp: ${data.stats[3].base_stat} / Defensa Esp: ${data.stats[4].base_stat}</p>

        <button onclick="toggleFavorito(${data.id}, &quot;${data.name}&quot;)">
          <span id="corazon-${data.id}">${esFavorito ? "❤️" : "🤍"}</span> Favorito
        </button>
      </section>
    `;
  } catch (error) {
    root.innerHTML = "<p>Error al cargar los datos del Pokémon.</p>";
  }
}
