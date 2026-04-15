// UI.js
export class UI {
    constructor() {
        // Referencias de control general
        this.statusMessage = document.getElementById('status-message');
        this.quickIpNavbar = document.getElementById('quick-ip'); // IP en el navbar
        
        // Referencias de la Cabecera Visual
        this.flagImg = document.getElementById('ui-flag');
        this.emojiSpan = document.getElementById('ui-emoji');
        this.countryCommon = document.getElementById('ui-country');
        this.countryOfficial = document.getElementById('ui-country-official');

        // Referencias de los Mosaicos de Datos (Grid)
        this.elements = {
            continent: document.getElementById('ui-continent'),
            capital: document.getElementById('ui-capital'),
            zip: document.getElementById('ui-zip'),
            lat: document.getElementById('ui-lat'),
            lon: document.getElementById('ui-lon'),
            currencyName: document.getElementById('ui-currency-name'),
            currencySymbol: document.getElementById('ui-currency-symbol'),
            time: document.getElementById('ui-time')
        };
    }

    showLoading() {
        // Reset visual y mostrar spinners/mensajes
        this.statusMessage.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Consultando...';
        this.statusMessage.className = 'badge bg-light text-dark rounded-pill px-3 py-2 mt-4 shadow-sm';
        
        this.quickIpNavbar.textContent = 'IP: Cargando...';
        this.countryCommon.textContent = '-';
        this.countryOfficial.textContent = '-';
        
        // Ocultar bandera y emoji hasta que carguen
        this.flagImg.classList.add('d-none');
        this.emojiSpan.classList.add('d-none');
    }

    showError(message) {
        this.statusMessage.textContent = `❌ Error: ${message}`;
        this.statusMessage.className = 'badge bg-danger rounded-pill px-3 py-2 mt-4 shadow-sm';
    }

    renderData(geoData) {
        // 1. Actualizar Estados y Navbar
        this.statusMessage.textContent = '✅ Conexión Localizada';
        this.statusMessage.className = 'badge bg-success rounded-pill px-3 py-2 mt-4 shadow-sm';
        this.quickIpNavbar.textContent = `IP: ${geoData.ip}`;

        // 2. Rellenar CABECERA (Bandera, Emoji, Nombres)
        if (geoData.location.country_flag) {
            this.flagImg.src = geoData.location.country_flag;
            this.flagImg.classList.remove('d-none');
        }
        
        if (geoData.location.country_emoji) {
            this.emojiSpan.textContent = geoData.location.country_emoji;
            this.emojiSpan.classList.remove('d-none');
        }

        this.countryCommon.textContent = geoData.location.country_name || 'N/A';
        this.countryOfficial.textContent = geoData.location.country_name_official || 'N/A';

        // 3. Rellenar MOSAICOS (Grid)
        this.elements.continent.textContent = geoData.location.continent_name || 'N/A';
        this.elements.capital.textContent = geoData.location.country_capital || 'N/A';
        this.elements.zip.textContent = geoData.location.zipcode || 'N/A';
        this.elements.lat.textContent = geoData.location.latitude || 'N/A';
        this.elements.lon.textContent = geoData.location.longitude || 'N/A';
        this.elements.currencyName.textContent = geoData.currency.name || 'N/A';
        this.elements.currencySymbol.textContent = geoData.currency.symbol || 'N/A';
        
        // Formatear un poco la hora para que no sea tan larga (opcional)
        // Ejemplo original: "2026-03-07 10:37:38.987+0100" -> "2026-03-07 10:37"
        const fullTime = geoData.time_zone.current_time || '';
        this.elements.time.textContent = fullTime.substring(0, 16) || 'N/A';
    }
}