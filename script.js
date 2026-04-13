// ambil bagian layar kalkulatornya
let display = document.getElementById("display");

// fungsi buat nambah angka atau tanda ke layar
function appendValue(value) {
    display.value += value; // nambahin isi ke layar
}

// fungsi buat hapus semua isi layar
function clearDisplay() {
    display.value = ""; // jadi kosong lagi
}

// fungsi buat hapus 1 karakter terakhir
function deleteLast() {
    display.value = display.value.slice(0, -1); // ngapus 1 angka paling belakang
}

// fungsi buat menghitung hasil
function calculate() {
    try {
        display.value = eval(display.value); // ngitung dari input yang ada

        display.classList.add("result-animation"); // biar ada animasi dikit

        setTimeout(() => {
            display.classList.remove("result-animation"); // balikin ke semula
        }, 300);

    } catch {
        display.value = "Error"; // kalau salah input
    }
}