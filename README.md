# Kejutan Tahun Baru 2027

## Struktur
app.py, web/ (index.html, style.css, app.js), assets/audio/, requirements.txt

## Jalankan di Windows 11
1. Pasang Python 3.11+ (centang "Add to PATH").
2. Di folder proyek, buka Terminal:
   py -m venv .venv
   .venv\Scripts\python -m pip install -r requirements.txt
   .venv\Scripts\python -m streamlit run app.py

## Ganti lagu
Simpan MP3 yang boleh kamu pakai sebagai assets/audio/lagu.mp3. Usahakan di bawah 10 MB.
Di repositori publik, file itu bisa diunduh siapa saja, jadi pastikan izinnya mencakup hal itu.

## Ganti teks
Edit web/app.js: CARDS, WISHES, dan teks di fungsi render() serta finale().

## Deploy ke Streamlit Community Cloud
1. Buat repositori di github.com (New repository).
2. Add file > Upload files: unggah seluruh isi folder proyek, lalu Commit.
3. Buka share.streamlit.io, masuk dengan GitHub.
4. Create app, pilih repositori, branch main, main file app.py, Deploy.
5. Salin URL *.streamlit.app dan kirim ke pasanganmu. Cek pengaturan Sharing agar bisa dibuka.

Jika error: lihat log (Manage app). Pastikan requirements.txt ada di root dan nama file persis (huruf besar/kecil berpengaruh).
Jangan simpan API key di repositori.

## Checklist
- [ ] 6 adegan terbuka, tombol Next/Kembali/Ulangi berfungsi
- [ ] Amplop terbuka
- [ ] Play/Jeda dan volume (setelah MP3 dipasang)
- [ ] Teks tidak terpotong di HP
- [ ] Finale: dua siluet, kembang api, Pipo datang membawa bunga
