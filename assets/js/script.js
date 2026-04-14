document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos los elementos del DOM
    const ipDisplay = document.getElementById('ip-display');
    const continentDisplay = document.getElementById('continent-display');
    const cityDisplay = document.getElementById('city-display');
    const btnRecargar = document.getElementById('btn-recargar');

    // URLs y Keys
    const apiUrlIpify = 'https://api.ipify.org/?format=json';
    const apiKeyGeo = 'b1e35d4898b144a99864fc773757229e';

    // Función asíncrona para obtener y mostrar los datos
    const obtenerDatosGeo = async () => {
        // Estado visual de "Carga"
        ipDisplay.textContent = 'Buscando...';
        continentDisplay.textContent = '...';
        cityDisplay.textContent = '...';
        
        btnRecargar.disabled = true;
        btnRecargar.textContent = 'Consultando APIs...';

        try {
            // --- PASO 1: Obtener la IP Pública ---
            const respuestaIp = await fetch(apiUrlIpify);
            if (!respuestaIp.ok) throw new Error('Fallo al obtener la IP de ipify');
            
            const datosIp = await respuestaIp.json();
            const ipPublica = datosIp.ip;
            
            // Mostramos la IP en la interfaz
            ipDisplay.textContent = ipPublica;

            // --- PASO 2: Obtener la Geolocalización con esa IP ---
            const apiUrlGeo = `https://api.ipgeolocation.io/v3/ipgeo?apiKey=${apiKeyGeo}&ip=${ipPublica}`;
            const respuestaGeo = await fetch(apiUrlGeo);
            
            if (!respuestaGeo.ok) throw new Error('Fallo al obtener datos de ipgeolocation');
            
            const datosGeo = await respuestaGeo.json();

            // Mostramos el Continente y Ciudad en el HTML
            // Accedemos a las propiedades location.continent_name y location.city
            continentDisplay.textContent = datosGeo.location.country_name || 'Desconocido';
            cityDisplay.textContent = datosGeo.location.city || 'Desconocida';

            // Mostramos el JSON completo de Geolocation en la consola como solicitaste
            console.log('✅ Objeto completo de Geolocation:', datosGeo.time_zone.dst_start.utc_time,datosGeo.time_zone.dst_end.utc_time);

        } catch (error) {
            // Manejo de errores si alguna de las dos APIs falla
            console.error('❌ Ocurrió un error:', error);
            ipDisplay.textContent = 'Error';
            continentDisplay.textContent = 'Error';
            cityDisplay.textContent = 'Error';
        } finally {
            // Restauramos el botón
            btnRecargar.disabled = false;
            btnRecargar.textContent = 'Obtener Datos';
        }
    };

    // Ejecutamos la función al cargar la página
    obtenerDatosGeo();

    // Evento para el botón
    btnRecargar.addEventListener('click', obtenerDatosGeo);
});