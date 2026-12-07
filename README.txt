BANK ASPIRASI POLIMEDIA - PROTOTYPE INTERAKTIF

CARA MENJALANKAN:
1. Extract file ZIP ini.
2. Buka folder di VS Code.
3. Jalankan index.html dengan Live Server (disarankan) atau buka langsung di browser.
4. Coba login/masuk ke halaman mahasiswa, buka Buat Aspirasi, isi form lalu kirim.
5. Buka Riwayat untuk melihat aspirasi tersimpan.
6. Buka admin.html untuk melihat kiriman dan pilih Verifikasi & Tindak Lanjut.
7. Ubah status/tanggapan lalu simpan.

CATATAN:
- Ini prototype frontend. Data disimpan di localStorage browser, bukan server/database.
- Data hanya tersedia pada browser dan perangkat yang sama.
- Untuk reset data prototype, buka Developer Tools > Console lalu jalankan:
  localStorage.removeItem('polimedia_aspirations_v1')
- Lampiran kecil (maks. sekitar 900 KB) ikut disimpan sebagai data lokal; lampiran lebih besar hanya dicatat nama dan ukurannya.
- Desain halaman asli dipertahankan; app.js menambahkan fungsi simpan, riwayat, admin, dan status.
