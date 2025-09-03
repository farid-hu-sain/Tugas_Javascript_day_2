let nama = String(prompt("Masukkan nama anda"));
if (nama)
    console.log("Selamat datang " + nama)
else
    console.log("Anda tidak memasukkan nama")

function hitungDiskon(totalbelanja, persenDiskon){
    let totalDiskon = totalbelanja * (100 - persenDiskon) / 100;
    return totalDiskon;
}
console.log(hitungDiskon(100000, 10));

function hitungpajak (gaji, persenpajak){
    let totalpajak = gaji * (100 - persenpajak) / 100;
    return totalpajak;
}
console.log(hitungpajak(950000, 10));

function cekkelayakan(umur, punyaSIM){
    if (umur >= 17 && punyaSIM == true){
        console.log("Anda layak mengemudi");
    }
    else {
        console.log("Anda tidak layak mengemudi");
    }
}
console.log(cekkelayakan(18, true));

function ceksuhu(suhu){
    if (suhu > 30)
        console.log("Suhu panas");
    else if (suhu = 20-30)
        console.log("Suhu normal");
    else if (suhu < 20)
        console.log("Suhu ");
}
console.log(ceksuhu(25));




