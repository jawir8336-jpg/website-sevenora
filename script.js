/* =========================================================
   PUSAT DATA WEBSITE SEVENNORA
   (Ubah isi di bagian ini kapan pun ada pembaruan konten)
   ========================================================= */
const DATA_SEVENNORA = {
  // 1. Ganti dengan nomor WhatsApp admin (awali dengan 62 tanpa tanda +)
  nomorWhatsApp: "6285353558456",

  // 2. Daftar Layanan & Paket Website (bisa ditambah/dikurangi)
  layanan: [
    {
      nama: "Landing Page UMKM",
      harga: "Mulai Rp 350.000",
      deskripsi: "Cocok untuk promosi produk, jasa lokal, atau kampanye digital satu halaman.",
      fitur: [
        "Desain Modern & Responsif HP",
        "Tombol Order Langsung ke WhatsApp",
        "Gratis Subdomain & Hosting Dasar",
        "Revisi Desain 2x"
      ]
    },
    {
      nama: "Company Profile",
      harga: "Mulai Rp 750.000",
      deskripsi: "Membangun kredibilitas usaha, organisasi, atau lembaga secara profesional.",
      fitur: [
        "Hingga 5 Halaman Informasi",
        "Galeri Produk & Profil Usaha",
        "Integrasi Google Maps & Media Sosial",
        "Panduan Pengelolaan Website"
      ]
    },
    {
      nama: "Katalog Digital & Custom",
      harga: "Mulai Rp 1.200.000",
      deskripsi: "Solusi katalog produk interaktif atau kebutuhan sistem web khusus.",
      fitur: [
        "Tampilan Katalog Produk Rapi",
        "Fitur Pencarian & Kategori",
        "Optimasi Kecepatan Akses",
        "Dukungan Teknis Tim Sevennora"
      ]
    }
  ],

  // 3. Profil 7 Anggota Tim (Silakan isi nama dan peran masing-masing anggota)
  anggotaTim: [
    { inisial: "A1", nama: "Anggota 1", peran: "Project Manager" },
    { inisial: "A2", nama: "Anggota 2", peran: "UI/UX Designer" },
    { inisial: "A3", nama: "Anggota 3", peran: "Frontend Developer" },
    { inisial: "A4", nama: "Anggota 4", peran: "Backend Developer" },
    { inisial: "A5", nama: "Anggota 5", peran: "Content & Copywriter" },
    { inisial: "A6", nama: "Anggota 6", peran: "Quality Assurance" },
    { inisial: "A7", nama: "Anggota 7", peran: "Marketing & Client Relations" }
  ]
};

/* =========================================================
   MESIN RENDER OTOMATIS (Jangan diubah kecuali paham JS)
   ========================================================= */

// Fungsi membuka WhatsApp dengan pesan otomatis
function bukaWhatsApp(pesanTambahan = "") {
  const teks = pesanTambahan
    ? `Halo Tim SEVENNORA! Saya tertarik dengan paket *${pesanTambahan}*. Boleh minta info lebih lanjut?`
    : "Halo Tim SEVENNORA! Saya ingin berkonsultasi mengenai pembuatan website.";
  const url = `https://wa.me/${DATA_SEVENNORA.nomorWhatsApp}?text=${encodeURIComponent(teks)}`;
  window.open(url, "_blank");
}

// Render Daftar Layanan ke HTML
const layananContainer = document.getElementById("layanan-container");
DATA_SEVENNORA.layanan.forEach((item) => {
  const fiturHTML = item.fitur.map((f) => `<li>${f}</li>`).join("");
  layananContainer.innerHTML += `
    <div class="card">
      <h3>${item.nama}</h3>
      <div class="price-tag">${item.harga}</div>
      <p style="margin-bottom: 14px;">${item.deskripsi}</p>
      <ul class="fitur-list">${fiturHTML}</ul>
      <button class="btn-paket" onclick="bukaWhatsApp('${item.nama}')">Pesan Paket Ini</button>
    </div>
  `;
});

// Render Daftar 7 Anggota Tim ke HTML
const timContainer = document.getElementById("tim-container");
DATA_SEVENNORA.anggotaTim.forEach((anggota) => {
  timContainer.innerHTML += `
    <div class="card team-card">
      <div class="avatar">${anggota.inisial}</div>
      <span class="role-badge">${anggota.peran}</span>
      <h3>${anggota.nama}</h3>
    </div>
  `;
});

// Event tombol WhatsApp utama & menu mobile
document.getElementById("btn-wa-utama").addEventListener("click", () => bukaWhatsApp());

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});