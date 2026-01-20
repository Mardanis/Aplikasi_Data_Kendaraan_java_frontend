# Frontend Aplikasi Kendaraan

Frontend web application untuk mengelola data kendaraan yang terintegrasi dengan API Java Spring Boot.

## Struktur Project

```
├── index.html          # Halaman utama - daftar kendaraan
├── form.html           # Form tambah/edit kendaraan
├── css/
│   └── style.css       # Custom styles
├── js/
│   ├── config.js       # Konfigurasi API
│   ├── kendaraan.js    # Logic untuk halaman utama
│   └── form.js         # Logic untuk form
└── README.md
```

## Fitur

- ✅ Menampilkan daftar kendaraan
- ✅ Tambah kendaraan baru
- ✅ Edit kendaraan
- ✅ Hapus kendaraan
- ✅ Error handling
- ✅ Loading indicator
- ✅ Validasi form

## Setup Backend Java

Pastikan backend Java Spring Boot Anda memiliki:

### 1. CORS Configuration

```java
@Configuration
@EnableWebMvc
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000", "http://127.0.0.1:5500")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

### 2. REST Controller Endpoints

```java
@RestController
@RequestMapping("/api/kendaraan")
public class KendaraanController {
    
    @GetMapping
    public List<Kendaraan> getAllKendaraan() { ... }
    
    @GetMapping("/{id}")
    public Kendaraan getKendaraanById(@PathVariable String id) { ... }
    
    @PostMapping
    public Kendaraan createKendaraan(@RequestBody Kendaraan kendaraan) { ... }
    
    @PutMapping("/{id}")
    public Kendaraan updateKendaraan(@PathVariable String id, @RequestBody Kendaraan kendaraan) { ... }
    
    @DeleteMapping("/{id}")
    public void deleteKendaraan(@PathVariable String id) { ... }
}
```

### 3. Model Kendaraan

```java
public class Kendaraan {
    private String nomorRegistrasi;
    private String namaPemilik;
    private String alamat;
    private String merkKendaraan;
    private Integer tahunPembuatan;
    private Integer kapasitasSilinder;
    private String warnaKendaraan;
    private String bahanBakar;
    
    // getters and setters
}
```

## Cara Menjalankan

1. **Jalankan Backend Java**
   ```bash
   mvn spring-boot:run
   ```
   Backend akan berjalan di `http://localhost:8080`

2. **Jalankan Frontend**
   - Buka `index.html` di browser, atau
   - Gunakan live server (VS Code extension), atau
   - Gunakan simple HTTP server:
     ```bash
     python -m http.server 3000
     ```

## Konfigurasi

Edit `js/config.js` untuk mengubah URL API:

```javascript
const CONFIG = {
    API_BASE_URL: "http://localhost:8080/api",
    ENDPOINTS: {
        KENDARAAN: "/kendaraan"
    }
};
```

## Troubleshooting

### CORS Error
- Pastikan CORS dikonfigurasi dengan benar di backend
- Periksa URL yang diizinkan di konfigurasi CORS

### Connection Refused
- Pastikan backend Java berjalan di port 8080
- Periksa firewall atau antivirus yang mungkin memblokir koneksi

### Data Tidak Muncul
- Buka Developer Tools (F12) untuk melihat error di console
- Periksa Network tab untuk melihat status HTTP request