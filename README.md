# Rizki Sundara — Portofolio V5

Proyek Next.js ini menggunakan App Router, TypeScript dan static export. Jalankan dari root repo dengan Node.js 22 dan npm.

    npm ci
    npm run dev

Buka http://localhost:3000/ untuk halaman utama. Data proyek dan studi kasus disimpan dalam components/v5/data.ts. Setiap studi kasus memiliki halaman dengan URL sendiri di /projects/[slug]/. Komponen lain ada di components/v5. Edit teks kedua bahasa pada komponen yang sesuai.

## Pengujian lokal

    npm run typecheck
    npm install --no-save --package-lock=false @playwright/test
    npx playwright install chromium
    npx playwright test

## Deploy

GitHub Actions menjalankan npm ci dan npm run build di cabang utama dengan PAGES_BUILD=true serta NEXT_PUBLIC_BASE_PATH dari konfigurasi Pages. Hasil static export ada di out/. Gambar, font, ikon dan CV publik tersedia di public/. Ilustrasi proyek menggunakan data contoh.
