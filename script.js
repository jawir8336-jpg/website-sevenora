/* =========================================================
   PUSAT DATA SEVENNORA (Ubah isi di sini kapan saja)
   ========================================================= */
const DATA_SEVENNORA = {
  nomorWhatsApp: "6285353558456",

  layanan: [
    {
      nama: "Landing Page UMKM",
      harga: "Mulai Rp 350.000",
      deskripsi: "Halaman promosi fokus konversi untuk produk atau jasa usaha Anda.",
      fitur: [
        "Desain Modern & Responsif HP",
        "Tombol Chat Langsung ke WhatsApp",
        "Gratis Hosting Dasar",
        "Revisi Desain 2x"
      ]
    },
    {
      nama: "Company Profile",
      harga: "Mulai Rp 750.000",
      deskripsi: "Membangun kredibilitas usaha, komunitas, atau organisasi.",
      fitur: [
        "Struktur Multi-Halaman Rapi",
        "Profil Usaha & Galeri",
        "Integrasi Lokasi & Media Sosial",
        "Panduan Pengelolaan Website"
      ]
    },
    {
      nama: "Katalog Digital & Custom",
      harga: "Mulai Rp 1.200.000",
      deskripsi: "Etalase katalog produk atau kebutuhan fitur website khusus.",
      fitur: [
        "Tampilan Katalog Produk Terstruktur",
        "Akses Cepat di HP & Desktop",
        "Kustomisasi Sesuai Kebutuhan",
        "Pendampingan Tim Sevennora"
      ]
    }
  ],

  portofolio: [
    {
      foto: "", // Contoh nanti diisi: "images/karya-1.jpg"
      judul: "Website Kedai Kopi Lokal",
      kategori: "Landing Page UMKM",
      deskripsi: "Halaman profil kedai kopi lengkap dengan daftar menu dan alur pemesanan."
    },
    {
      foto: "", // Contoh nanti diisi: "images/karya-2.jpg"
      judul: "Katalog Fashion & Kriya",
      kategori: "Katalog Digital",
      deskripsi: "Katalog produk usaha lokal agar mudah dijelajahi calon pembeli."
    },
    {
      foto: "", // Contoh nanti diisi: "images/karya-3.jpg"
      judul: "Profil Jasa & Konsultan",
      kategori: "Company Profile",
      deskripsi: "Website profil profesional untuk menampilkan layanan dan kontak bisnis."
    }
  ],

  anggotaTim: [
    { foto: "images/shafira.jpeg", inisial: "A1", nama: "Shafira", peran: "Project Manager" },
    { foto: "images/nasywa.jpeg", inisial: "A2", nama: "Nasywa ", peran: "UI/UX Designer" },
    { foto: "images/reza.jpeg", inisial: "A3", nama: "Reza", peran: "Frontend Developer" },
    { foto: "images/dzulfikar.jpeg", inisial: "A4", nama: "Dzulfikar", peran: "Backend Developer" },
    { foto: "images/sausan.jpeg", inisial: "A5", nama: "Sausan", peran: "Content & Copywriter" },
    { foto: "images/kiran.jpeg", inisial: "A6", nama: "Kiran ", peran: "Quality Assurance" },
    { foto: "images/almaira.jpeg", inisial: "A7", nama: "Almaira ", peran: "Marketing & Client Relations" }
  ]
};

// Menu mobile
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// Pindah ke halaman konsultasi sambil membawa nama paket
function pilihPaketKeKonsultasi(namaPaket) {
  window.location.href = `konsultasi.html?paket=${encodeURIComponent(namaPaket)}`;
}

// Render halaman layanan.html
const layananContainer = document.getElementById("layanan-container");
if (layananContainer) {
  DATA_SEVENNORA.layanan.forEach((item) => {
    const fiturHTML = item.fitur.map((f) => `<li>${f}</li>`).join("");
    layananContainer.innerHTML += `
      <div class="card">
        <h3>${item.nama}</h3>
        <div class="price-tag">${item.harga}</div>
        <p style="margin-bottom: 14px;">${item.deskripsi}</p>
        <ul class="fitur-list">${fiturHTML}</ul>
        <button class="btn-paket" onclick="pilihPaketKeKonsultasi('${item.nama}')">Pilih & Mulai Konsultasi</button>
      </div>
    `;
  });
}

// Render halaman portofolio.html
const portoContainer = document.getElementById("portofolio-container");
if (portoContainer) {
  DATA_SEVENNORA.portofolio.forEach((item) => {
    const mediaHTML = item.foto
      ? `<img src="${item.foto}" alt="${item.judul}" class="porto-img" />`
      : `<div class="porto-placeholder">${item.kategori}</div>`;

    portoContainer.innerHTML += `
      <div class="card">
        ${mediaHTML}
        <span class="role-badge">${item.kategori}</span>
        <h3>${item.judul}</h3>
        <p>${item.deskripsi}</p>
      </div>
    `;
  });
}

// Render halaman tim.html
const timContainer = document.getElementById("tim-container");
if (timContainer) {
  DATA_SEVENNORA.anggotaTim.forEach((anggota) => {
    const tampilanFoto = anggota.foto
      ? `<img src="${anggota.foto}" alt="${anggota.nama}" class="foto-tim" />`
      : `<div class="avatar">${anggota.inisial}</div>`;

    timContainer.innerHTML += `
      <div class="card team-card">
        ${tampilanFoto}
        <span class="role-badge">${anggota.peran}</span>
        <h3>${anggota.nama}</h3>
      </div>
    `;
  });
}

// Logika halaman konsultasi.html
const formKonsultasi = document.getElementById("form-konsultasi");
const selectPaket = document.getElementById("paket");
if (selectPaket) {
  const params = new URLSearchParams(window.location.search);
  const paketDariUrl = params.get("paket");
  if (paketDariUrl) {
    selectPaket.value = paketDariUrl;
  }
}

if (formKonsultasi) {
  formKonsultasi.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const usaha = document.getElementById("usaha").value.trim();
    const paket = document.getElementById("paket").value;
    const catatan = document.getElementById("catatan").value.trim();

    const pesan = `Halo Tim SEVENNORA!\n` +
      `Nama: ${nama}\n` +
      `Usaha/Bisnis: ${usaha || "-"}\n` +
      `Pilihan Paket: ${paket}\n` +
      `Kebutuhan: ${catatan || "Ingin konsultasi pembuatan website."}`;

    window.open(`https://wa.me/${DATA_SEVENNORA.nomorWhatsApp}?text=${encodeURIComponent(pesan)}`, "_blank");
  });
}