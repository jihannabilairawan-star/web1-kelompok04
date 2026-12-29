// Validasi formulir kontak sisi klien (data fiktif)
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

const fields = {
  nama: document.getElementById("nama"),
  email: document.getElementById("email"),
  pesan: document.getElementById("pesan"),
};

function setStatus(type, text) {
  statusEl.className = `alert alert-${type}`;
  statusEl.textContent = text;
  statusEl.classList.remove("d-none");
}

function validateField(input) {
  const value = input.value.trim();
  let valid = false;

  if (input.id === "nama") valid = value.length >= 2;
  if (input.id === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (input.id === "pesan") valid = value.length >= 10;

  input.classList.toggle("is-invalid", !valid);
  input.classList.toggle("is-valid", valid);
  return valid;
}

Object.values(fields).forEach((input) => {
  input.addEventListener("input", () => validateField(input));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = Object.values(fields).map(validateField);
  const allValid = results.every(Boolean);

  if (!allValid) {
    setStatus("danger", "Periksa kembali kolom yang masih belum sesuai.");
    const firstInvalid = form.querySelector(".is-invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  setStatus("success", `Pesan dari ${fields.nama.value.trim()} berhasil divalidasi (simulasi).`);
  form.reset();
  Object.values(fields).forEach((input) => {
    input.classList.remove("is-valid", "is-invalid");
  });
});