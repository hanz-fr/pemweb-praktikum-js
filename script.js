/* A1 */
const btnPesan = document.querySelector(".banner-btn");

btnPesan.addEventListener("click", function (e) {
  e.preventDefault();
  alert("Promo aktif! Ongkir gratis untuk pesanan pertama Anda.");
});

/* A2 */
const judulBanner = document.querySelector(".promo-banner h2");

judulBanner.innerText = "🎉 Promo Spesial Hari Ini!";

/* A3 */
const cards = document.querySelectorAll(".restaurant-card");

console.log(cards);

let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
}

console.log("Jumlah restoran: " + total);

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