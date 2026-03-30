/* A1 */
const btnPesan = document.querySelector(".banner-btn"); // baris yang menyebabkan error

btnPesan.addEventListener("click", function (e) {
  e.preventDefault();
  alert("Promo aktif! Ongkir gratis untuk pesanan pertama Anda.");
});

/* 
Penjelasan singkat: alert tidak muncul karena seharusnya nama class adalah 'banner-btn',
bukan 'banner-buttons'
*/


/* A2 */
const judulBanner = document.querySelector(".promo-banner h2"); // baris yang menyebabkan error

judulBanner.innerText = "🎉 Promo Spesial Hari Ini!";

/* 
Penjelasan singkat: Error terjadi karena tag <h2> tidak memiliki id 'promo-heading'. Oleh karena itu diganti
menjadi querySelector('promo-banner h2'); agar bisa mengakses <h2>
*/


/* A3 */
const cards = document.querySelectorAll(".restaurant-card");

let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
}

/* 
Penjelasan:
Bug 1: console menampilkan jumlah restoran 1, padahal ada 6. 
Selain itu, variable cards juga tidak ada isi apapun.
Diperbaiki dengan merubah menjadi .restaurant-card

Bug 2: Ini yang menyebabkan jumlah restoran: 1, loopingnya salah. cards berisi 0 elemen, tetapi jumlah restoran nya malah 1.
Diperbaiki dengan mengganti '<=' menjadi '<'

Bug 1 terjadi karena salah nama class, yang seharusnya adalah .restaurant-card
Bug 2 terjadi karena looping seharusnya ‘<’ bukan ‘<=’. Disebabkan oleh i dimulai dari 0. 
Jika ingin memakai ‘<=’, ganti  i menjadi = 1. Karena paling umum looping dimulai dari 0, 
maka saya akan mengganti operator menjadi ‘<’ saja.
*/


/* B1 */
const categoryItems = document.querySelectorAll(".category-item");

categoryItems.forEach((e) =>
  e.addEventListener("click", () => {
    categoryItems.forEach((e) => e.classList.remove("active"));
    e.classList.add("active");
  }),
);

/* B2 */
const search = document.querySelector(".search-input");
const restaurantCards = document.querySelectorAll(".restaurant-card");
const restaurantNames = [];
restaurantCards.forEach((e) => restaurantNames.push(
    e.querySelector(".resto-info h3").textContent.toLowerCase(),
  ),
);

search.addEventListener("input", () => {
  restaurantCards.forEach(function (e) {
    if (e.querySelector(".resto-info h3").textContent.toLowerCase().includes(search.value.toLowerCase())) {
      e.style.display = "";
    } else {
      e.style.display = "none";
    }
  });
});

/* B3 */
const pesan = document.getElementById("pesan-ulasan");
const namaReviewer = document.getElementById('nama-reviewer');
const ulasan = document.getElementById('isi-ulasan');
const submitBtn = document.getElementById('btn-kirim-ulasan');

submitBtn.addEventListener("click", () => {
    pesan.innerHTML = "";
    pesan.style.color = 'none';

    if (namaReviewer.value.length <= 0) {
        pesan.innerHTML += "Nama tidak boleh kosong!<br>";
        pesan.style.color = '#ef4444';
    }else if (ulasan.value.length <= 0) {
        pesan.innerHTML += "Ulasan tidak boleh kosong!<br>";
        pesan.style.color = '#ef4444';
    } else if (ulasan.value.length < 10) {
        pesan.innerHTML += "Ulasan terlalu singkat. Minimal 10 karakter.<br>";
        pesan.style.color = '#f97316';
    } else {
        pesan.innerHTML += `Terima kasih, ${namaReviewer.value}! Ulasanmu telah dikirim.`;
        pesan.style.color = '#22c55e';

        namaReviewer.value = "";
        ulasan.value = "";
    }
})