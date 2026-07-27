// Tombol Salam - Mengambil data dari API
document.getElementById('btn-salam').addEventListener('click', async () => {
    try {
            const response = await fetch('/api/salam');
                    const data = await response.json();
                            document.getElementById('hasil-salam').textContent =
                                        `${data.pesan} | Waktu: ${data.waktu}`;
                                            } catch (error) {
                                                    document.getElementById('hasil-salam').textContent =
                                                                'Halo juga dari website ini! 🎉';
                                                                    }
                                                                    });

                                                                    // Form Kontak
                                                                    document.getElementById('form-kontak').addEventListener('submit', (e) => {
                                                                        e.preventDefault();
                                                                            alert('Terima kasih! Pesan Anda sudah diterima 📩');
                                                                                e.target.reset();
                                                                                });

                                                                                // Smooth Scroll untuk navigasi
                                                                                document.querySelectorAll('nav a[href^="#"]').forEach(link => {
                                                                                    link.addEventListener('click', (e) => {
                                                                                            e.preventDefault();
                                                                                                    const target = document.querySelector(link.getAttribute('href'));
                                                                                                            target.scrollIntoView({ behavior: 'smooth' });
                                                                                                                });
                                                                                                                });

                                                                                                                console.log('🚀 Website berhasil dimuat!');