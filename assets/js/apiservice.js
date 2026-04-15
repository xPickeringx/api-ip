// ApiService.js
export class ApiService {
    constructor() {
        this.ipifyUrl = 'https://api.ipify.org/?format=json';
        this.geoApiKey = 'b1e35d4898b144a99864fc773757229e';
        this.geoBaseUrl = 'https://api.ipgeolocation.io/v3/ipgeo';
    }

    // Método para obtener la IP
    async getPublicIp() {
        try {
            const response = await fetch(this.ipifyUrl);
            if (!response.ok) throw new Error('Error al obtener la IP');
            const data = await response.json();
            return data.ip;
        } catch (error) {
            console.error('Error en ApiService (IP):', error);
            throw error;
        }
    }

    // Método para obtener la geolocalización basada en una IP
    async getGeolocation(ip) {
        try {
            const url = `${this.geoBaseUrl}?apiKey=${this.geoApiKey}&ip=${ip}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error('Error al obtener la Geolocalización');
            return await response.json();
        } catch (error) {
            console.error('Error en ApiService (Geo):', error);
            throw error;
        }
    }
}