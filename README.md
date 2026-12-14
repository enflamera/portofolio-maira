# Portofolio Maira 2026

Cover persis dari Figma: export frame cover sebagai PNG (2x) lalu simpan sebagai assets/cover.png. Gambar avatar bulat: assets/profil/avatar.png.

Bagian About me: taruh dua foto full body (PNG transparan) di assets/profil/body-1.png dan body-2.png, lalu potret tanpa latar di assets/profil/potret.png.
Feed branding sosmed paling bagus 3:4 (dua terakhir dibuat 1:1), dokumentasi feeds 1:1, brosur 2 gambar (assets/brosur/1.jpg dan 2.jpg).

Bagian Branding: kertas coret-coret ditaruh sebagai PNG di assets/branding-konsep/1.png (rasio sekitar 29:40, bisa transparan). Jumlahnya diatur di CFG.n.sk.
Mosaik implementasi: 12 gambar di assets/branding-logo/1.jpg sampai 12.jpg. Perkiraan rasio per nomor: 1 (1.7:1), 2 (0.85:1 tinggi), 3 (1.1:1), 4 (2.3:1 lebar), 5 (1.7:1), 6 (1.5:1), 7 (1.1:1), 8 (0.85:1 tinggi), 9 (1.7:1), 10 (1.7:1), 11 (1.5:1), 12 (0.55:1 sangat tinggi). Gambar otomatis dipotong mengisi kotak.

Bagian Game UI: 6 gambar 16:9 di assets/ui-game/1.jpg sampai 6.jpg (2 kolom, 3 baris di desktop, 1 kolom di HP).

Cara ganti isi:
1. Taruh gambar di folder assets, beri nama 1.jpg, 2.jpg, dst. Foto profil: assets/profil/foto.jpg. Cover playlist: assets/spotify/cover.jpg.
2. Jumlah gambar per bagian diatur di CFG.n pada bagian script index.html.
3. Playlist Spotify: isi CFG.spotify dengan ID playlist (bagian setelah /playlist/ pada link, sebelum tanda tanya). Kalau kosong, tampil kartu contoh.
4. Kontak: ubah email, ig, gh pada CFG.

Cara pakai sebagai PWA: upload seluruh folder ke hosting HTTPS (Netlify, Vercel, GitHub Pages), buka di HP atau Chrome desktop, lalu pilih Install atau Add to Home Screen. Kalau mau mencoba di komputer: jalankan "python3 -m http.server" di folder ini lalu buka http://localhost:8000.
Setelah mengganti gambar, naikkan versi cache di sw.js (C="maira-v2").
