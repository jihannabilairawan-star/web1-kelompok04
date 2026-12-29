// Pencarian dan filter tabel data buku di admin/data.html
var searchInput = document.getElementById("search-book");
var categorySelect = document.getElementById("filter-category");
var statusSelect = document.getElementById("filter-status");
var bookList = document.getElementById("book-list");
var resultCount = document.getElementById("result-count");
var emptyMessage = document.getElementById("empty-message");

function filterBuku() {
    var kataKunci = searchInput.value.toLowerCase().trim();
    var kategoriPilih = categorySelect ? categorySelect.value.toLowerCase() : "";
    var statusPilih = statusSelect.value.toLowerCase();
    var baris = bookList.getElementsByTagName("tr");
    var jumlahTampil = 0;

    for (var i = 0; i < baris.length; i++) {
        var kolom = baris[i].getElementsByTagName("td");
        var kode = kolom[0].innerText.toLowerCase();
        var judul = kolom[1].innerText.toLowerCase();
        var penulis = kolom[2].innerText.toLowerCase();
        var kategori = kolom[3].innerText.toLowerCase();
        var status = kolom[5].innerText.toLowerCase().trim();

        var cocokKata = kode.indexOf(kataKunci) !== -1 ||
            judul.indexOf(kataKunci) !== -1 ||
            penulis.indexOf(kataKunci) !== -1;
        var cocokKategori = kategoriPilih === "" || kategori === kategoriPilih;
        var cocokStatus = statusPilih === "" || status === statusPilih;

        if (cocokKata && cocokKategori && cocokStatus) {
            baris[i].style.display = "";
            jumlahTampil++;
        } else {
            baris[i].style.display = "none";
        }
    }

    resultCount.innerText = "Menampilkan " + jumlahTampil + " buku";
    if (emptyMessage) {
        emptyMessage.classList.toggle("d-none", jumlahTampil > 0);
    }
}

searchInput.addEventListener("input", filterBuku);
statusSelect.addEventListener("change", filterBuku);
if (categorySelect) {
    categorySelect.addEventListener("change", filterBuku);
}
