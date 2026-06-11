let genreAktif = "Semua";
let jumlahKeranjang = 0;

// Render Buku
function renderBuku(data) {
    const container = document.getElementById("buku-container");

    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center text-gray-500">
                Buku tidak ditemukan
            </div>
        `;
        return;
    }

    data.forEach((buku) => {

        const statusStok =
            buku.stok_buku > 0
                ? `<span class="text-green-600 font-semibold">Stok: ${buku.stok_buku}</span>`
                : `<span class="text-red-600 font-semibold">Stok Habis</span>`;

        container.innerHTML += `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">

                <div class="h-56 bg-indigo-700 flex items-center justify-center">
                    <h2 class="text-white text-xl font-bold text-center px-3">
                        ${buku.judul_buku}
                    </h2>
                </div>

                <div class="p-4">
                    <p><strong>Penulis:</strong> ${buku.penulis}</p>
                    <p><strong>Penerbit:</strong> ${buku.penerbit}</p>

                    <p class="mt-2 text-indigo-700 font-bold">
                        Rp ${buku.harga.toLocaleString('id-ID')}
                    </p>

                    <div class="mt-2">
                        ${statusStok}
                    </div>

                    <button
                        onclick="tambahKeranjang(${buku.id})"
                        class="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
                    >
                        Masukkan Keranjang
                    </button>
                </div>

            </div>
        `;
    });
}

// Filter Genre
function filterGenre(genre, element){

    genreAktif = genre;

    document.querySelectorAll(".genre-btn")
    .forEach(btn => {
        btn.classList.remove("active");
    });

    element.classList.add("active");

    if(genre === "Semua"){
        renderBuku(bukuData);
        return;
    }

    const hasil = bukuData.filter(
        buku => buku.genre === genre
    );

    renderBuku(hasil);
}

function showToast(pesan, warna = "bg-green-600") {
    const toast = document.getElementById("toast");
    toast.textContent = pesan;
    toast.className = `fixed top-5 right-5 text-white px-5 py-3 rounded-lg shadow-lg z-50 ${warna}`;
    toast.classList.remove("hidden");

    setTimeout(() => {
        toast.classList.add("hidden");
    }, 2500);
}
// Search Multi Keyword
document.getElementById("search")
.addEventListener("keyup", function () {

    const keyword =
        this.value.toLowerCase();

    let hasil = bukuData.filter((buku) => {

        return (
            buku.judul_buku
                .toLowerCase()
                .includes(keyword)

            ||

            buku.penulis
                .toLowerCase()
                .includes(keyword)

            ||

            buku.penerbit
                .toLowerCase()
                .includes(keyword)
        );

    });

    if (genreAktif !== "Semua") {
        hasil = hasil.filter(
            buku => buku.genre === genreAktif
        );
    }

    renderBuku(hasil);
});

// Simulasi Keranjang
function tambahKeranjang(id) {

    const buku =
        bukuData.find(
            item => item.id === id
        );

    if (buku.stok_buku > 0) {

        buku.stok_buku--;

        jumlahKeranjang++;

        document.getElementById("cart-count")
            .textContent = jumlahKeranjang;

        showToast(
            `"${buku.judul_buku}" berhasil ditambahkan ke keranjang!`
        );
        renderBuku(
            genreAktif === "Semua"
                ? bukuData
                : bukuData.filter(
                    item => item.genre === genreAktif
                )
        );

    } else {

        showToast(
            "stok Buku Habis!", 
            "bg-red-600"
        )

    }
}

// Tampilkan semua buku saat pertama kali dibuka
renderBuku(bukuData);