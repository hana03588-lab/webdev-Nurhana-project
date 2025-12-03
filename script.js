// ====== Fitur 1: Ubah Warna Tema (Dark/Light Mode) ======

const themeBtn = document.getElementById("themeBtn");
let darkMode = false;

themeBtn.addEventListener("click", function () {
    darkMode = !darkMode;

    if (darkMode) {
        document.body.style.backgroundColor = "#222";
        document.body.style.color = "white";
        console.log("Dark Mode diaktifkan");
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        console.log("Light Mode diaktifkan");
    }
});

// ====== Fitur 2: Sapaan Pengunjung ======

const greetBtn = document.getElementById("greetBtn");

greetBtn.addEventListener("click", function () {
    console.log("Tombol 'Sapa Saya' diklik");

    let nama = prompt("Nurhana");
    if (nama) {
        document.getElementById("greeting").innerText = "Halo, " + Nurhana + "!";
    } else {
        document.getElementById("greeting").innerText = "Halo, Pengunjung!";
    }
});