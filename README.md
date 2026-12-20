<<<<<<< HEAD
Week 2 menggunakan Node.js, Express.js, MySQL, Prisma ORM, JavaScript, HTML, CSS, Bootstrap, dan Postman.

MEngikuti struktur folder yang direkomendasikan, folder dan file yang dibuat secara manual untuk mengatur kode aplikasi, seperti routes, controllers, middlewares, dan utilities. Selain itu, ada beberapa folder dan file yang terbentuk secara otomatis selama proses instalasi software yang digunakan.

Instalasi dilakukan dengan mengunduh proyek dan menjalankan perintah `npm install` untuk memasang seluruh dependensi. Selanjutnya, konfigurasi database dilakukan melalui file `.env`, kemudian menjalankan migrasi database, generate Prisma Client, dan seed untuk memasukkan data awal. Server dapat dijalankan menggunakan perintah `npm run dev`.

Mengikuti week 1, ada fitur untuk menampilkan, menambahkan, mengubah, menghapus laporan barang, melihat kategori barang, mencari laporan, serta menggunakan validasi input, dan penanganan error.

Database terdiri dari dua model utama, yaitu Category dan Item. Keduanya memiliki relasi one-to-many, sehingga satu kategori dapat memiliki banyak laporan barang.

API menyediakan endpoint untuk menampilkan seluruh kategori dan laporan barang, menampilkan detail barang berdasarkan ID, menambahkan laporan baru, memperbarui laporan, serta menghapus laporan.

Pengujian API dilakukan menggunakan Postman untuk memastikan setiap endpoint berjalan dengan baik. Pengujian mencakup operasi GET, POST, PUT, dan DELETE, serta pengujian error seperti kategori dengan ID tidak valid dan data barang yang tidak ditemukan. File Postman Collection disimpan di dalam folder `postman`.
=======
# TPM_BE_MiniProject2_GLENDALYSANDER_1
>>>>>>> origin/main
