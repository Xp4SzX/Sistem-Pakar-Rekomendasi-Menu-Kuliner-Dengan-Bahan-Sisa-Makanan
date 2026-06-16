# 🍳 Sistem Pakar Rekomendasi Menu Kuliner Berdasarkan Sisa Bahan Makanan

## 📌 Deskripsi

Sistem Pakar Rekomendasi Menu Kuliner Berdasarkan Sisa Bahan Makanan merupakan aplikasi berbasis web yang membantu pengguna menemukan rekomendasi menu makanan berdasarkan bahan-bahan yang tersedia di rumah.

Sistem ini menerapkan metode **Forward Chaining** sebagai mesin inferensi untuk mencocokkan bahan yang dimiliki pengguna dengan basis pengetahuan berupa aturan (rules) menu makanan. Selain itu, sistem menggunakan metode **Threshold** untuk menentukan tingkat kecocokan suatu menu berdasarkan persentase bahan yang tersedia.

Dengan sistem ini, pengguna dapat mengurangi pemborosan bahan makanan serta memperoleh ide menu yang dapat dibuat dari bahan yang tersedia.

---

## 🎯 Tujuan

- Membantu pengguna menemukan menu makanan dari sisa bahan yang tersedia.
- Mengurangi pemborosan bahan makanan.
- Memberikan rekomendasi menu berdasarkan tingkat kecocokan bahan.
- Mengimplementasikan metode Forward Chaining dalam sistem pakar.

---

## 🧠 Metode yang Digunakan

### 1. Forward Chaining

Forward Chaining merupakan metode penalaran yang dimulai dari fakta-fakta yang diketahui (input bahan makanan dari pengguna) menuju kesimpulan (rekomendasi menu).

Contoh:

**Fakta yang dipilih pengguna:**
- Telur
- Nasi
- Kecap

**Rule:**

IF Telur AND Nasi AND Kecap  
THEN Nasi Goreng

Maka sistem akan merekomendasikan **Nasi Goreng**.

---

### 2. Threshold

Threshold digunakan untuk menghitung tingkat kecocokan bahan terhadap suatu menu.

Rumus:

```text
Threshold (%) =
(Jumlah Bahan Cocok / Total Bahan Menu) × 100%
```

Contoh:

Menu Nasi Goreng membutuhkan:
- Nasi
- Telur
- Kecap
- Bawang

Pengguna memiliki:
- Nasi
- Telur
- Kecap

Perhitungan:

```text
(3 / 4) × 100% = 75%
```

Karena nilai threshold mencapai 75%, maka menu dapat direkomendasikan.

---

## ✨ Fitur Sistem

### Fitur Pengguna

- Melihat daftar bahan makanan.
- Memilih bahan yang tersedia.
- Mendapatkan rekomendasi menu.
- Melihat persentase kecocokan menu.
- Melihat bahan yang kurang.
- Melihat detail resep makanan.
- Melihat langkah memasak.

---

## 🏗️ Arsitektur Sistem

```text
Pengguna
    │
    ▼
Input Bahan Makanan
    │
    ▼
Mesin Inferensi
(Forward Chaining)
    │
    ▼
Perhitungan Threshold
    │
    ▼
Rekomendasi Menu

---

## ✨ Anggota Kelompok

### Kelompok 5

- Arrafi Hilmi 23552011388
- Naufal Aulia Nuchrizal 23552011366
- Arizal Junior 23552011310
- Salsabila Syazwani 23552011402
- lisa Ayu Aryanti 23552011432
- Sheila Nur Hamidah 23552011398

---
