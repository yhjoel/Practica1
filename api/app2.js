// Nombre: Joel Yujra Huanca - CI: 10916168

let paginaActual = 0;
const limite = 20;

document.addEventListener("DOMContentLoaded", () => {
  cargarPokemons();
  document.getElementById("siguiente").addEventListener("click", () => {
    paginaActual=paginaActual+1;
    cargarPokemons();
  });
  document.getElementById("anterior").addEventListener("click", () => {
    if (paginaActual > 0) {
      paginaActual=paginaActual-1;
      cargarPokemons();
    }
  });
  document.getElementById("buscar").addEventListener("click", buscarPokemon);
});

function cargarPokemons() {
  const offset = paginaActual * limite;
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${limite}&offset=${offset}`;
  fetch(url)
    .then(res => res.json())
    .then(data => {
      mostrarPokemons(data.results);
      document.getElementById("pagina").textContent = `Página ${paginaActual + 1}`;
    })
    .catch(err => console.error("Error:", err));
}

async function mostrarPokemons(lista) {
  const contenedor = document.getElementById("galeria");
  contenedor.innerHTML = "";
  for (const p of lista) {
    const res = await fetch(p.url);
    const data = await res.json();

    const card = document.createElement("div");
    card.classList.add("pokemon");
    card.innerHTML = `<img src="${data.sprites.front_default}" alt="${data.name}"><p><strong>${data.id}. ${data.name}</strong></p>`;
    contenedor.appendChild(card);
  }
}
function buscarPokemon() {
  const nombre = document.getElementById("filtro").value.trim().toLowerCase();
  if (!nombre) {
    cargarPokemons();
    return;
  }
  const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;
  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("pokemon no encontrado");
      return res.json();
    })
    .then(data => {
      const contenedor = document.getElementById("galeria");
      contenedor.innerHTML = "";
      const card = document.createElement("div");
      card.classList.add("pokemon");
      card.innerHTML = `<img src="${data.sprites.front_default}" alt="${data.name}"><p><strong>${data.id}. ${data.name}</strong></p>`;
      contenedor.appendChild(card);
      document.getElementById("pagina").textContent = "resultado de búsqueda";
    })
    .catch(() => {
      document.getElementById("galeria").innerHTML = "<p>No se encontró el Pokémon.</p>";
      document.getElementById("pagina").textContent = "";
    });
}
