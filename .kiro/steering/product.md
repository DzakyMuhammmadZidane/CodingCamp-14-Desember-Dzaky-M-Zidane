# Product Context: To-Do List Life Dashboard

## Vision
Dashboard sederhana yang membantu pengguna mengatur aktivitas sehari-hari dengan antarmuka yang bersih, minimalis, dan mudah digunakan.

## Target Users
- Pengguna yang ingin meningkatkan produktivitas
- Pengguna yang membutuhkan timer fokus (Pomodoro)
- Pengguna yang ingin mengakses situs favorit dengan cepat

## Core Value Proposition
Aplikasi ini menyediakan satu tempat untuk:
- Melacak tugas harian
- Fokus dengan teknik Pomodoro
- Akses cepat ke situs web favorit
- Melihat waktu dan tanggal saat ini

## Key Features

### 1. Waktu dan Tanggal
- Menampilkan waktu dan tanggal saat ini secara real-time
- Sapaan dinamis berdasarkan waktu (pagi/siang/sore/malam)
- **[Future]** Nama khusus pada sapaan (Custom Name in Greeting)

### 2. Timer Fokus (Pomodoro)
- Timer default 25 menit
- Kontrol: Start, Stop, Reset
- **[Future]** Mengubah durasi waktu Pomodoro

### 3. To-Do List
- Tambah tugas baru
- Edit tugas yang ada
- Tandai tugas sebagai selesai
- Hapus tugas
- Persistent storage menggunakan Local Storage
- **[Future]** Mencegah tugas yang sama ditambahkan berulang kali

### 4. Quick Links
- Tombol untuk membuka situs web favorit
- Tautan disimpan di Local Storage
- Dapat dikustomisasi pengguna

## Design Principles
- **Simplicity First**: Antarmuka bersih dan mudah dipahami
- **No Configuration Needed**: Dapat langsung digunakan tanpa setup rumit
- **Performance**: Loading cepat, interaksi responsif, no lag
- **Visual Clarity**: Hierarki visual jelas dengan tipografi yang mudah dibaca

## Constraints
- Tidak ada backend server
- Data hanya disimpan di client-side (Local Storage)
- Harus kompatibel dengan browser modern (Chrome, Firefox, Edge, Safari)
- Vanilla JavaScript only (no frameworks)
