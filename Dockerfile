# ==========================================
# DOCKERFILE - Resep untuk membuat Image
# ==========================================

# 1️⃣ FROM - Pilih "base image" (fondasi)
# Kita pakai Node.js versi 18 dengan Alpine Linux (ringan)
FROM node:18-alpine

# 2️⃣ WORKDIR - Buat dan pindah ke folder kerja di dalam container
# Semua perintah setelah ini akan dijalankan di folder /app
WORKDIR /app

# 3️⃣ COPY - Salin file dari komputer kita ke dalam container
# Format: COPY <sumber di komputer> <tujuan di container>
COPY package.json .

# 4️⃣ RUN - Jalankan perintah saat BUILD image
# Install dependencies
RUN npm install

# 5️⃣ COPY - Salin semua file lainnya
COPY . .

# 6️⃣ EXPOSE - Dokumentasi port yang digunakan (opsional tapi recommended)
EXPOSE 3000

# 7️⃣ CMD - Perintah yang dijalankan saat CONTAINER START
# Ini adalah perintah default saat container dijalankan
CMD ["npm", "start"]
