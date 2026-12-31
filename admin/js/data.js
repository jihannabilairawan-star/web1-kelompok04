// Data fiktif koleksi buku Perpustakaan Prodi
const books = [
  { kode: "BK-001", judul: "Dasar Pemrograman Web", penulis: "Rina Sari", status: "Tersedia" },
  { kode: "BK-002", judul: "Struktur Data & Algoritma", penulis: "Budi Santoso", status: "Dipinjam" },
  { kode: "BK-003", judul: "Interaksi Manusia & Komputer", penulis: "Dewi Lestari", status: "Tersedia" }
];

const tbody = document.getElementById("data-tbody");
const searchInput = document.getElementById("search-input");
const statusFilter = document.getElementById("status-filter");
const resultCount = document.getElementById("result-count");
const formAlert = document.getElementById("form-alert");
const addForm = document.getElementById("add-book-form");
const addModalEl = document.getElementById("addModal");
const deleteModalEl = document.getElementById("deleteModal");
const toastEl = document.getElementById("actionToast");

let pendingDeleteKode = null;
let lastFocusTrigger = null;

function showToast(message) {
  if (!toastEl || !window.bootstrap) return;
  const body = document.getElementById("toast-body");
  if (body) body.textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl).show();
}

function showFormAlert(message) {
  if (!formAlert) return;
  formAlert.textContent = message;
  formAlert.classList.remove("d-none");
}

function hideFormAlert() {
  formAlert?.classList.add("d-none");
}

function renderTable() {
  if (!tbody) return;
  const query = (searchInput?.value || "").trim().toLowerCase();
  const status = statusFilter?.value || "semua";

  const filtered = books.filter((item) => {
    const matchText =
      item.kode.toLowerCase().includes(query) ||
      item.judul.toLowerCase().includes(query) ||
      item.penulis.toLowerCase().includes(query);
    const matchStatus = status === "semua" || item.status === status;
    return matchText && matchStatus;
  });

  if (resultCount) {
    const suffix = query || status !== "semua" ? " (terfilter)" : "";
    resultCount.textContent = `Menampilkan ${filtered.length} buku${suffix}`;
  }

  tbody.replaceChildren();
  if (filtered.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "text-center text-secondary py-3";
    td.textContent = "Data tidak ditemukan.";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach((item) => {
    const tr = document.createElement("tr");

    const tdKode = document.createElement("td");
    tdKode.textContent = item.kode;

    const tdJudul = document.createElement("td");
    tdJudul.textContent = item.judul;

    const tdPenulis = document.createElement("td");
    tdPenulis.textContent = item.penulis;

    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.textContent = item.status;
    badge.className = item.status === "Tersedia" ? "badge text-bg-success" : "badge text-bg-warning";
    tdStatus.appendChild(badge);

    const tdAksi = document.createElement("td");
    const btnDel = document.createElement("button");
    btnDel.type = "button";
    btnDel.className = "btn btn-sm btn-outline-danger";
    btnDel.dataset.bsToggle = "modal";
    btnDel.dataset.bsTarget = "#deleteModal";
    btnDel.dataset.kode = item.kode;
    btnDel.dataset.judul = item.judul;
    btnDel.textContent = "Hapus";
    tdAksi.appendChild(btnDel);

    tr.append(tdKode, tdJudul, tdPenulis, tdStatus, tdAksi);
    tbody.appendChild(tr);
  });
}

searchInput?.addEventListener("input", renderTable);
statusFilter?.addEventListener("change", renderTable);

addModalEl?.addEventListener("show.bs.modal", () => {
  hideFormAlert();
});

addForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const kode = document.getElementById("kode-buku").value.trim().toUpperCase();
  const judul = document.getElementById("judul-buku").value.trim();
  const penulis = document.getElementById("penulis-buku").value.trim();
  const status = document.getElementById("status-buku").value;

  if (!kode || !judul || !penulis) {
    showFormAlert("Kode buku, judul, dan penulis wajib diisi.");
    return;
  }

  if (books.some((b) => b.kode.toUpperCase() === kode)) {
    showFormAlert(`Kode buku ${kode} sudah terdaftar. Gunakan kode lain.`);
    return;
  }

  hideFormAlert();
  books.push({ kode, judul, penulis, status });
  renderTable();
  addForm.reset();

  if (addModalEl && window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(addModalEl).hide();
  }
  showToast(`Buku "${judul}" berhasil ditambahkan.`);
});

deleteModalEl?.addEventListener("show.bs.modal", (event) => {
  const trigger = event.relatedTarget;
  if (!trigger) return;
  lastFocusTrigger = trigger;
  pendingDeleteKode = trigger.getAttribute("data-kode");
  const judul = trigger.getAttribute("data-judul");
  const label = document.getElementById("delete-book-label");
  if (label) label.textContent = `${pendingDeleteKode} — ${judul}`;
});

document.getElementById("confirm-delete-btn")?.addEventListener("click", () => {
  if (!pendingDeleteKode) return;
  const idx = books.findIndex((b) => b.kode === pendingDeleteKode);
  if (idx !== -1) {
    const [removed] = books.splice(idx, 1);
    renderTable();
    showToast(`Buku "${removed.judul}" dihapus.`);
  }
  pendingDeleteKode = null;
  if (deleteModalEl && window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(deleteModalEl).hide();
  }
  lastFocusTrigger?.focus?.();
});

renderTable();