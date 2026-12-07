// Data katalog barang sesuai Tabel 1 pada lembar kerja
const dataBarang = [
  { no: 1, kode: "BHN-001", nama: "Tepung Terigu", kategori: "Bahan Baku", stok: 8, satuan: "kg", min: 20 },
  { no: 2, kode: "BHN-002", nama: "Gula Pasir", kategori: "Bahan Baku", stok: 35, satuan: "kg", min: 15 },
  { no: 3, kode: "BHN-003", nama: "Minyak Goreng", kategori: "Bahan Baku", stok: 0, satuan: "liter", min: 10 },
  { no: 4, kode: "KTG-004", nama: "Kopi Sachet Hitam", kategori: "Bahan Baku", stok: 10, satuan: "sachet", min: 25 },
  { no: 5, kode: "KTG-005", nama: "Kopi Susu Sachet", kategori: "Bahan Baku", stok: 40, satuan: "sachet", min: 20 },
  { no: 6, kode: "KTG-006", nama: "Kopi Cappucino", kategori: "Bahan Baku", stok: 0, satuan: "sachet", min: 15 },
  { no: 7, kode: "KTG-007", nama: "Krimer Nabati", kategori: "Bahan tambahan", stok: 12, satuan: "kg", min: 10 },
  { no: 8, kode: "KTG-008", nama: "Gula aren cair", kategori: "Bahan tambahan", stok: 3, satuan: "botol", min: 10 },
  { no: 9, kode: "KTG-009", nama: "Susu kental manis", kategori: "Bahan tambahan", stok: 25, satuan: "kaleng", min: 10 },
  { no: 10, kode: "KTG-010", nama: "Gelas plastik 12 oz", kategori: "Perlengkapan", stok: 5, satuan: "pcs", min: 50 },
  { no: 11, kode: "KTG-011", nama: "Sedotan Steril", kategori: "Perlengkapan", stok: 100, satuan: "pcs", min: 30 }
];

// Fungsi menentukan status stok otomatis
function hitungStatus(stok, min) {
  if (stok <= 0) {
    return { label: "HABIS", kelas: "status-habis" };
  } else if (stok < min) {
    return { label: "HAMPIR HABIS", kelas: "status-hampir" };
  } else {
    return { label: "AMAN", kelas: "status-aman" };
  }
}

// Fungsi memperbarui teks banner peringatan di atas tabel
function updateBanner() {
  let hampirHabis = 0;
  let habis = 0;

  dataBarang.forEach(item => {
    if (item.stok <= 0) habis++;
    else if (item.stok < item.min) hampirHabis++;
  });

  const bannerText = document.getElementById("bannerText");
  bannerText.innerHTML = `⚠️ Peringatan Stok: <strong>${hampirHabis} barang hampir habis</strong> dan <strong>${habis} barang habis</strong>, segera restok!`;
}

// Fungsi mengubah jumlah stok saat pengguna mengedit angka di tabel
function ubahStok(index, nilaiBaru) {
  const angka = parseInt(nilaiBaru);
  dataBarang[index].stok = isNaN(angka) || angka < 0 ? 0 : angka;
  renderTabel();
}

// Fungsi menampilkan baris tabel sesuai pencarian dan filter kategori
function renderTabel() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const kategoriDipilih = document.getElementById("categoryFilter").value;
  const tbody = document.getElementById("tabelBody");
  tbody.innerHTML = "";

  dataBarang.forEach((item, index) => {
    const cocokKata = item.nama.toLowerCase().includes(keyword) || item.kode.toLowerCase().includes(keyword);
    const cocokKategori = kategoriDipilih === "Semua" || item.kategori === kategoriDipilih;

    if (cocokKata && cocokKategori) {
      const status = hitungStatus(item.stok, item.min);
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.no}</td>
        <td><strong>${item.kode}</strong></td>
        <td>${item.nama}</td>
        <td>${item.kategori}</td>
        <td>
          <input type="number" min="0" class="stok-input" value="${item.stok}" onchange="ubahStok(${index}, this.value)" />
        </td>
        <td>${item.satuan}</td>
        <td>${item.min}</td>
        <td><span class="badge ${status.kelas}">${status.label}</span></td>
      `;
      tbody.appendChild(tr);
    }
  });

  updateBanner();
}

// Langsung arahkan ke WhatsApp saat tombol konsultasi/pesan diklik
function bukaModal() {
  const nomorWA = "6287794622551";
  const pesan = encodeURIComponent(
    "Halo Me.Stok! Saya ingin konsultasi dan memesan Paket Website Analisis Stok Barang seharga Rp 1.275.000."
  );
  const url = ["https://", "wa.me/", nomorWA, "?text=", pesan].join("");
  window.open(url, "_blank");
}

function tutupModal() {
  document.getElementById("ctaModal").style.display = "none";
}

function kirimPesanan(e) {
  e.preventDefault();
  const nomorWA = "6287794622551";
  const nama = document.getElementById("namaPemesan").value;
  const usaha = document.getElementById("jenisUsaha").value;
  const pesan = encodeURIComponent(
    "Halo Me.Stok! Saya " + nama + " (" + usaha + ") tertarik memesan Paket Website Analisis Stok Barang seharga Rp 1.275.000."
  );
  const url = ["https://", "wa.me/", nomorWA, "?text=", pesan].join("");
  tutupModal();
  window.open(url, "_blank");
}

// Jalankan pertama kali saat halaman selesai dimuat
renderTabel();
