let pokemones = [];
let totalPokes = 1025; // cantidad total que quieres mostrar

// =========================
// 🔌 Funciones de conexión
// =========================

// Filtro por tipo de Pokémon
async function conexionLista(filtrotipo) {
  if (filtrotipo === "All") {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${totalPokes}`);
    const data = await res.json();
    return data.results;
  } else {
    const res = await fetch(`https://pokeapi.co/api/v2/type/${filtrotipo}`);
    const data = await res.json();
    const pokemonesTipo = [];
    for (let i = 0; i < data.pokemon.length; i++) {
      pokemonesTipo.push(data.pokemon[i].pokemon);
    }
    return pokemonesTipo;
  }
}

// Conexión general (todos los pokémon)
async function conexion() {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${totalPokes}`);
  const data = await res.json();
  return data.results;
}

// Cargar todos los Pokémon al iniciar
async function General() {
  if (pokemones.length === 0) {
    pokemones = await conexion();
  }
  Home(pokemones);
}

// Filtro dinámico
async function FiltroConexion(Elfiltro) {
  document.getElementById("la-lista").innerHTML = "";
  pokemones = await conexionLista(Elfiltro);
  const listaHTML = GenerarLista(pokemones);
  document.getElementById("la-lista").innerHTML = listaHTML;
}

// Ejecutar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", General);