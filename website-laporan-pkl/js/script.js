function bukaHalaman(id, tombol) {

    // Menyembunyikan semua halaman
    const halaman = document.querySelectorAll(".section");

    halaman.forEach(function(item) {
        item.classList.remove("active");
    });

    // Menampilkan halaman yang dipilih
    document.getElementById(id).classList.add("active");

    // Menghapus status aktif semua tombol
    const tombolMenu = document.querySelectorAll(".menu button");

    tombolMenu.forEach(function(btn) {
        btn.classList.remove("active");
    });

    // Memberi warna pada tombol yang dipilih
    tombol.classList.add("active");

    // Kembali ke bagian atas halaman
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
