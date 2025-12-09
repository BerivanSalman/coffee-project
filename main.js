// üzerinde çalışacağımız elementleri HTML'den alıp javascripte tanıtıyoruz
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const closeBtn = document.getElementById("close-btn");
console.log(closeBtn);

//  menü butonuna basınca menünün açılmasını sağlayan olay dinleyicisi
menuBtn.addEventListener("click", () => {
  navbar.classList.remove("hidden");
});

//  kapatma butonuna basınca menünün kapanmasını sağlayan olay dinleyicisi
closeBtn.addEventListener("click", () => {
  navbar.classList.add("hidden");
});
