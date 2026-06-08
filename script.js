const select = document.getElementById("pokemonSelect");

// Cargar los primeros 151 Pokémon
async function cargarPokemones() {
    const respuesta = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151"
    );

    const data = await respuesta.json();

    select.innerHTML = '<option value="">Seleccione un Pokémon</option>';

    data.results.forEach((pokemon) => {
        const option = document.createElement("option");
        option.value = pokemon.name;
        option.textContent =
            pokemon.name.charAt(0).toUpperCase() +
            pokemon.name.slice(1);

        select.appendChild(option);
    });
}

async function buscarPokemon() {
    const nombre = select.value;

    if (!nombre) return;

    const respuesta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nombre}`
    );

    const data = await respuesta.json();

    document.getElementById("resultado").innerHTML = `
        <h2>${data.name.toUpperCase()}</h2>
        <img src="${data.sprites.other["official-artwork"].front_default}">
        <p><strong>ID:</strong> ${data.id}</p>
        <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
        <p><strong>Altura:</strong> ${data.height}</p>
        <p><strong>Peso:</strong> ${data.weight}</p>
    `;
}

cargarPokemones();