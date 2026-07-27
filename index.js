const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve file statis dari folder "public"
app.use(express.static(path.join(__dirname, 'public')));

// Route utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
    });

    // API sederhana (bonus)
    app.get('/api/salam', (req, res) => {
        res.json({
                pesan: "Halo! Ini API pertamaku 🎉",
                        waktu: new Date().toLocaleString('id-ID')
                            });
                            });

                            // Jalankan server
                            app.listen(PORT, () => {
                                console.log(`✅ Server berjalan di http://localhost:${PORT}`);
                                });

                                module.exports = app;