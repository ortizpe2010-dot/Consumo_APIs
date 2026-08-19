// Clave de la API
// Clave de prueba funcional de OpenWeatherMap
let apiKey = '810e8315ee6e37b2e9b2321b7ea8f7e3'; 

function buscarClima() {
  let ciudadInput = document.getElementById('ciudad');
  let resultado = document.getElementById('resultado');
  let ciudad = ciudadInput.value.trim();

  if (ciudad === '') {
    alert('Por favor escribe el nombre de una ciudad');
    return;
  }

  // URL con HTTPS obligatorio
  let url = 'https://api.openweathermap.org/data/2.5/weather?q=' + ciudad + '&units=metric&lang=es&appid=' + apiKey;

  resultado.innerHTML = '<p>Cargando clima...</p>';

  fetch(url)
    .then(function(respuesta) {
      return respuesta.json();
    })
    .then(function(datos) {
      // Verificamos si el código de respuesta de la API es 200 (éxito)
      if (datos.cod === 200) {
        resultado.innerHTML = 
          '<h3>' + datos.name + ', ' + datos.sys.country + '</h3>' +
          '<p><b>Temperatura:</b> ' + Math.round(datos.main.temp) + ' °C</p>' +
          '<p><b>Sensación térmica:</b> ' + Math.round(datos.main.feels_like) + ' °C</p>' +
          '<p><b>Estado:</b> ' + datos.weather[0].description + '</p>';
      } else if (datos.cod === "404" || datos.cod === 404) {
        resultado.innerHTML = '<p style="color: red;">Ciudad no encontrada. Intenta con otra.</p>';
      } else if (datos.cod === 401) {
        resultado.innerHTML = '<p style="color: red;">Error: API Key no válida o aún no activada.</p>';
      } else {
        resultado.innerHTML = '<p style="color: red;">Error: ' + datos.message + '</p>';
      }
    })
    .catch(function(error) {
      console.log('Error de red o conexión: ', error);
      resultado.innerHTML = '<p style="color: red;">Error de conexión a internet o al consultar la API.</p>';
    });
}