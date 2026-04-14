document.addEventListener('DOMContentLoaded', () => {
    const ipDisplay = document.getElementById('ip-display');
    const btnRecargar = document.getElementById('btn-recargar'); // Seleccionamos el botón
    const apiUrl = 'https://api.ipify.org?format=json';

    // Creamos una función que encapsula la lógica de obtener la IP
    const obtenerIP = () => {
        // Estado visual de "Carga"
        ipDisplay.textContent = 'Obteniendo IP...';
        ipDisplay.style.color = '#2563eb'; // Restauramos el color original
        btnRecargar.disabled = true; // Deshabilitamos el botón para evitar múltiples clics
        btnRecargar.textContent = 'Cargando...'; 

        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error en la respuesta de la red');
                }
                return response.json();
            })
            .then(data => {
                const ipPublica = data.ip;
                ipDisplay.textContent = ipPublica;
                console.log('✅ Tu IP pública es:', ipPublica);
            })
            .catch(error => {
                console.error('❌ Hubo un problema al obtener la IP:', error);
                ipDisplay.textContent = 'Error al obtener la IP';
                ipDisplay.style.color = '#dc2626'; 
            })
            .finally(() => {
                // El bloque finally se ejecuta SIEMPRE, haya éxito o error.
                // Lo usamos para restaurar el estado del botón.
                btnRecargar.disabled = false;
                btnRecargar.textContent = 'Recargar IP';
            });
    };

    // 1. Llamamos a la función automáticamente cuando carga la página
    obtenerIP();

    // 2. Agregamos el evento al botón para que llame a la función al hacer clic
    btnRecargar.addEventListener('click', obtenerIP);
});