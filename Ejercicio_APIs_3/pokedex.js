function buscarPokemon() {
  let busqueda = document.getElementById('pokemon').value.toLowerCase().trim();
  let contenedor = document.getElementById('resultadoPokemon');

  if (busqueda === '') {
    alert('Ingresa el nombre de un pokemon');
    return;
  }

  let url = 'https://pokeapi.co/api/v2/pokemon/' + busqueda;

  fetch(url)
    .then(function(respuesta) {
      if (!respuesta.ok) {
        throw new Error('No encontrado');
      }
      return respuesta.json();
    })
    .then(function(datos) {
      let habilidadPrincipal = datos.abilities[0].ability.name;
      let tipo = datos.types[0].type.name;

      contenedor.innerHTML = 
        '<div class="tarjeta-pokemon">' +
          '<h3>' + datos.name.toUpperCase() + ' (#' + datos.id + ')</h3>' +
          '<img src="' + datos.sprites.front_default + '" alt="Pokemon">' +
          '<p><b>Tipo:</b> ' + tipo + '</p>' +
          '<p><b>Habilidad:</b> ' + habilidadPrincipal + '</p>' +
          '<p><b>Peso:</b> ' + datos.weight + '</p>' +
        '</div>';
    })
    .catch(function(error) {
      contenedor.innerHTML = '<p style="color: red;">El Pokémon no existe</p>';
    });
}