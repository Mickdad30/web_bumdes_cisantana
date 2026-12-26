// ==============================
// HALAMAN PEMERINTAHAN
// ==============================

// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {

    // Mengambil semua kotak struktur organisasi
    const boxes = document.querySelectorAll(".box");

    // Animasi ketika halaman dibuka
    boxes.forEach((box, index) => {
        box.style.opacity = "0";
        box.style.transform = "translateY(20px)";

        setTimeout(() => {
            box.style.transition = "all 0.5s ease";
            box.style.opacity = "1";
            box.style.transform = "translateY(0)";
        }, index * 100);
    });

    // Efek klik pada gambar
    boxes.forEach((box) => {
        const gambar = box.querySelector("img");

        gambar.style.cursor = "pointer";

        gambar.addEventListener("click", function () {
            const nama = box.querySelector("h4").textContent;
            const jabatan = box.querySelector("h5").textContent;

            alert(
                "Informasi Struktur Organisasi\n\n" +
                "Jabatan: " + jabatan + "\n" +
                "Nama: " + nama
            );
        });
    });

    // Mengatur tahun copyright secara otomatis
    const copyright = document.querySelector(".footer-bottom p");

    if (copyright) {
        copyright.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " Pemerintah Desa Cisantana. Hak Cipta Dilindungi.";
    }

});