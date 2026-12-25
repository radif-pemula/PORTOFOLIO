
// Menampilkan pesan ketika website dibuka
console.log("Welcome to my portfolio!");

// Mengambil semua link navigasi
const navigationLinks = document.querySelectorAll("nav a");

// Memberikan efek ketika menu diklik
navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log(
            "Kamu membuka menu: " + link.textContent
        );

    });

});
