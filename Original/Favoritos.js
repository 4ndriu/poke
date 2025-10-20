function Favoritos() {
  const root = document.getElementById("root");
  const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  if (favoritos.length === 0) {
    root.innerHTML = "<p>No hay Pokémon favoritos 😢</p>";
  } else {
    root.innerHTML = GenerarLista(favoritos);
  }
}