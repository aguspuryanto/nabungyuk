# NabungYuk PWA

Starter aplikasi personal saving tracker dengan React + Vite.

## Fitur MVP
- Dashboard total tabungan dan progres target.
- Buat target dengan nominal tujuan, nominal setoran, frekuensi, dan tanggal target.
- Tambah setoran dan riwayat aktivitas.
- Data disimpan di `localStorage` sehingga tetap tersedia offline pada perangkat yang sama.
- PWA manifest + service worker untuk cache app shell.
- Permintaan izin notifikasi browser dan pengingat saat aplikasi dibuka.
- Ekspor backup data JSON.

## Jalankan lokal
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```
Deploy folder `dist/` ke hosting HTTPS (Vercel, Netlify, Cloudflare Pages, atau hosting statis lain). HTTPS dibutuhkan untuk service worker dan PWA.

## Catatan offline & notifikasi
- Setelah aplikasi pernah dibuka online dan app shell tercache, halaman dapat dibuka kembali offline.
- Data tersimpan lokal di browser/perangkat. Belum ada akun, sinkronisasi cloud, atau pemulihan lintas perangkat.
- Browser tidak menjamin notifikasi terjadwal ketika PWA ditutup. Implementasi ini meminta izin notifikasi dan memunculkan pengingat ketika aplikasi aktif/dibuka. Pengingat yang benar-benar berjalan pada jam tertentu saat aplikasi tertutup memerlukan push notification + backend atau integrasi native.
- Font Google hanya dimuat saat online; fallback font sistem tetap tersedia offline.

## Pengembangan berikutnya
1. Jadwal pengingat yang andal via backend push (VAPID) atau aplikasi native.
2. Anggaran bulanan, pencatatan pemasukan/pengeluaran, dan kategori.
3. Grafik cashflow, kalender setoran, streak, dan badge pencapaian.
4. Ekspor CSV/PDF dan impor backup.
5. PIN/biometrik (untuk wrapper native), enkripsi data sensitif, dan sinkronisasi opsional.
6. Pengujian PWA, aksesibilitas, dan validasi input lebih lengkap.
