// Nombre: Joel Yujra Huanca - CI: 10916168

document.getElementById("buscar").addEventListener("click", () => {
  const tipo = document.getElementById("tipo").value;
  const valor = document.getElementById("valor").value.trim().toLowerCase();
  let url = "";

  if (tipo === "todos") {
    url = "https://digimon-api.vercel.app/api/digimon";
  } else if (tipo === "nombre") {
    url = `https://digimon-api.vercel.app/api/digimon/name/${valor}`;
  } else if (tipo === "nivel") {
    url = `https://digimon-api.vercel.app/api/digimon/level/${valor}`;
  }
  fetch(url)
    .then(res => res.json())
    .then(data => mostrarTabla(data))
    .catch(err => console.error("Error:", err));
});

function mostrarTabla(data) {
  const cuerpo = document.querySelector("#tabla tbody");
  cuerpo.innerHTML = "";

  if (!Array.isArray(data)) {
    cuerpo.innerHTML = `<tr><td colspan="2">Sin resultados</td></tr>`;
    return;
  }

  data.forEach(d => {
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>${d.name}</td><td>${d.level}</td>`;
    cuerpo.appendChild(fila);
  });
}
