# Shaadi Bliss - Undangan Pernikahan Online

Ini adalah aplikasi undangan pernikahan digital untuk **Solihin & Salsabila**, dibangun dengan Next.js, Tailwind CSS, dan Firebase.

## Fitur Utama

-   **Desain Elegan & Responsif**: Tampilan modern yang cantik di semua perangkat.
-   **Animasi Halus**: Interaksi yang lebih hidup dengan Framer Motion.
-   **Countdown Timer**: Hitung mundur menuju hari H.
-   **Detail Acara**: Informasi lengkap Akad & Resepsi dengan link Google Maps.
-   **Galeri Foto**: Carousel momen-momen bahagia pasangan.
-   **RSVP & Guestbook**: Tamu dapat mengkonfirmasi kehadiran dan mengirim doa, yang akan disimpan ke Firestore.
-   **Hadiah Digital**: Fitur untuk mengirim hadiah secara digital melalui transfer bank atau e-wallet.
-   **Musik Latar**: Musik romantis yang dapat diputar/dijeda.

## Teknologi yang Digunakan

-   **Frontend**: Next.js (React), TypeScript, Tailwind CSS, ShadCN/UI, Framer Motion
-   **Backend & Database**: Firebase (Firestore untuk data RSVP/komentar, Storage untuk bukti transfer)
-   **Hosting**: Firebase Hosting

## Persiapan & Instalasi

### 1. Clone Project

Clone repositori ini ke mesin lokal Anda.

### 2. Instalasi Dependensi

Jalankan perintah berikut untuk menginstal semua paket yang dibutuhkan:

```bash
npm install
```

### 3. Konfigurasi Firebase

Aplikasi ini memerlukan koneksi ke proyek Firebase.

1.  Buat proyek baru di [Firebase Console](https://console.firebase.google.com/).
2.  Di dalam proyek Anda, buat aplikasi Web.
3.  Salin konfigurasi Firebase (objek `firebaseConfig`) dari pengaturan proyek Anda.
4.  Buat file `.env.local` di root proyek dan tambahkan konfigurasi Firebase Anda di sana:

    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_SENDER_ID"
    NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

### 4. Setup Firestore

1.  Di Firebase Console, buka **Firestore Database** dan buat database baru.
2.  Mulai dalam **mode produksi**.
3.  Buka tab **Aturan** (Rules) dan perbarui dengan aturan berikut untuk mengizinkan tamu menulis data RSVP dan komentar, namun tidak bisa mengubah atau menghapus data orang lain:

    ```
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        // Izinkan siapa saja membaca komentar/RSVP
        match /invitations/{invitationId} {
          allow read: if true;
          allow write: if request.auth == null; // Izinkan tamu anonim untuk RSVP
        }
      }
    }
    ```

    *Catatan: Aturan di atas bersifat permisif untuk pengembangan. Untuk produksi, pertimbangkan aturan yang lebih ketat.*

## Menjalankan Aplikasi

Jalankan server pengembangan:

```bash
npm run dev
```

Buka [http://localhost:9002](http://localhost:9002) di browser Anda untuk melihat hasilnya.

## Deploy ke Firebase

Untuk mendeploy aplikasi ini ke Firebase Hosting, Anda perlu menginstal Firebase CLI:

```bash
npm install -g firebase-tools
```

Login ke akun Firebase Anda:

```bash
firebase login
```

Deploy aplikasi:

```bash
npm run build
firebase deploy --only hosting
```

Aplikasi Anda akan live di URL yang disediakan oleh Firebase.
