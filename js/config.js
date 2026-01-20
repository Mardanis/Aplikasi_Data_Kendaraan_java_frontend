// Konfigurasi API
const CONFIG = {
    API_BASE_URL: "http://localhost:8080/api",
    ENDPOINTS: {
        KENDARAAN: "/kendaraan"
    },
    TIMEOUT: 10000 // 10 detik
};

// Fungsi helper untuk membuat URL lengkap
function getApiUrl(endpoint) {
    return CONFIG.API_BASE_URL + CONFIG.ENDPOINTS[endpoint];
}

// Fungsi untuk mengecek koneksi API
function checkApiConnection() {
    return $.ajax({
        url: CONFIG.API_BASE_URL + "/health", // endpoint health check
        type: "GET",
        timeout: CONFIG.TIMEOUT
    });
}