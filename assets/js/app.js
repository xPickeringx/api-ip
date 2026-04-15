// app.js
import { ApiService } from './apiservice.js';
import { UI } from './UI.js';

// Instanciamos nuestras clases
const api = new ApiService();
const ui = new UI();

// Función principal de la aplicación
const initApp = async () => {
    ui.showLoading();

    try {
        // 1. Obtener la IP
        const ip = await api.getPublicIp();
        
        // 2. Obtener la información de geolocalización con esa IP
        const geoData = await api.getGeolocation(ip);
        
        // 3. Pintar los datos en la interfaz
        ui.renderData(geoData);
        
    } catch (error) {
        // En caso de fallar cualquiera de las promesas
        ui.showError(error.message);
    }
};

// Event Listeners
document.addEventListener('DOMContentLoaded', initApp);

document.getElementById('btn-refresh').addEventListener('click', () => {
    initApp();
});