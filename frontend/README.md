CampusFind
Lost & Found

Tema
CampusFind adalah system berbasis web yang digunakan untuk membantu mahasiswa melaporkan barang yang hilang maupun ditemukan di lingkungan kampus. Dibuat menggunakan HTML, CSS, dan JavaScript tanpa framework backend dan dijalankan menggunakan Live Server di VS Code (Week 1).

Struktur aplikasi dibagi menjadi beberapa modul berdasarkan fungsinya. `index.html` digunakan untuk membangun struktur halaman dan form input. `app.js` berfungsi sebagai penghubung utama yang mengatur event handling dan interaksi pengguna. `state.js` bertanggung jawab untuk mengelola data sementara menggunakan daftar data sementara (array of objects), dengan operasi tambah, baca, edit, dan hapus. `render.js` digunakan untuk menampilkan data secara dinamis melalui manipulasi DOM. Sementara itu, `helpers.js` menangani validasi input dan `asyncSim.js` digunakan untuk mensimulasikan proses asynchronous.

Cara kerja
Ketika pengguna mengisi form dan menekan tombol Add Report/Edit, aplikasi mengambil input, melakukan validasi, kemudian menjalankan simulasi penyimpanan menggunakan Promise dan async/await. Jika data valid, laporan disimpan ke dalam array. Setelah itu, DOM diperbarui sehingga laporan baru langsung muncul pada halaman. Pengguna juga dapat delete laporan yang sudah dibuat, dan mencari laporan berdasarkan nama barang, lokasi, kategori.
