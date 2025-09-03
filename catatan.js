// Variabel adalah wadah untuk menyimpan data diprogram.

// Praktik pemograman yang baik untuk selalu mendeklarasikan variabel sebelum digunakan.

// Deklarasi variabel :
// - Var
// - let
// - const

// cara deklarasi variabel :
// deklarasi = nama_variabel = nilai_variabel;

// contoh deklarasi variabel :
// - var x = nilai_variabel;
// - let y = nilai_variabel;
// - const z = nilai_variabel;

// Block Scope :

// var
// kelebihan : -dapat diakses di semua blok
//             -dapat dideklarasi ulang dalam lingkup yang sama
//             -harus langsung diberi nilai
//             -Jika var dideklarasikan di dalam fungsi, maka hanya dapat diakses dalam fungsi. Sedangkan jika di luar fungsi, bersifat global

// kekurangan : -Tidak bisa dideklarasikan ulang dalam lingkup yang sama
//             - jika dideklarasikan berulang ulang, maka data sebelumnya kan ter overwrite tanpa peringatan
//             - susah digunakan pada skala besar

// let 
// - code terbaru sehingga menjadi pengganti var
// - nilai nya bisa diubah pada pertengahan data
// - tidak dapat dideklarasikan ulang dalam Scope yang sama

// const 
// - variabel yang mutlak dan tak dapat diubah nilainya
// - tidak boleh dideklarasikan ulang dalam Scope yang sama
// - hanya dapat diakses dalam blok yang sama


// Cakupan Scope : 

let ("tidak bisa") 
    {let x : 
    {
        let x = 10;
    }
    }

const ("tidak bisa")
    {const x : 
    {
        const x = 10;
    }
    }

var ("bisa")
    {var x : 
    {
        var x = 10;
    }
    }

// Redeclaring out scope :

let 
    {let x : 4;
    {   
        let x = 2;
        x ; 2;
    
    }x ; 4; 
    }

const
    {const x : 4;
    {
        const x = 2;
        x ; 2;
    }x ; 4; 
    }

var 
    {var x : 4;
    {
        var x = 2;
        x ; 2;
    
    } x ; 2;  
    }


// Rwdeclaring in scope :

let (tidak bisa)
    {let x : 4;
    {
        let x = ;
        let x = 8;
    }let x = 5;
    }

const (tidak bisa)
    {const x = 4;
    {
        const x = 3;
        const x = 8;
    }const x = 5;
    }

var (bisa)
    {var x = 4;
    {
        var x = 3;
        var x = 8;
    }var x = 5;
    }

// Perubahan value setelah diinisialisasikan :

let (bisa)
    {let x = 4;
    {
      let x = 3;
        x = 8;
    } x = 5;
    }

var (bisa)
    {var x = 4;
    {
      var x = 3;
        x = 8;
    } x = 5;
    }

const (tidak bisa)
    {const x = 4;
    {
      const x = 3;
        x = 8;
    } x = 5;
    }

Type data pada JavaScript :

- Number : angka (1,2,3,4,5,6,7,8,9,10)
- String : kata (a,b,c,d,e,f,g,h,i,j)
- Boolean : benar atau salah (true, false)
- Null  : kosong (let x = null)
- Undefined : tidak ada nilai (let x)
- Symbol : unik (let x = Symbol("a"))
- BigInt : angka yang lebih besar dari yang dapat di representasikan oleh tipe data Number(Number hanya sampai Kuadraliun ) (let angkaBesar = BigInt("123456789012345678901234567890");)





Sturktur data atau kompleks : 
Object  (hewan: buaya, asal: amerika)
Array   (jambu, apel, kiwi)
index  'angka dimulai dari nol (O)'
function (nama_fungsi(parameter))
    {
    statement
}
OPERATOR JavaScript :
Operator aritmatika :
+ : penjumlahan
- : pengurangan
* : perkalian
/ : pembagian
% : sisa bagi
** : pangkat

Operator penugasan :
Buat memberi atau update nilai variabel.
let x = 5;
x += 3; // x = x + 3 → 8
x -= 2; // x = x - 2 → 6
x *= 4; // x = x * 4 → 24
x /= 6; // x = x / 6 → 4
x %= 3; // x = x % 3 → 1

3. Operator Perbandingan

Hasilnya selalu true/false (boolean).

let a = 5, b = "5";

console.log(a == b); 
console.log(a === b); 
console.log(a != b);  
console.log(a !== b); 

console.log(a > 3);   
console.log(a < 3);   
console.log(a >= 5);  
console.log(a <= 4);  

4. Operator Logika

Operator logika digunakan untuk menggabungkan beberapa kondisi.

let a = 5;

console.log(a > 3 && a < 10);
console.log(a > 3 || a < 4);
console.log(!(a > 3));

5. Operator Increment & Decrement

Nambah atau ngurangin 1 angka.

let i = 5;
console.log(++i); 
console.log(i++); 
console.log(--i); 
console.log(i--); 

6. Operator String

let nama = "Tuan";
let gelar = "Muda";
console.log(nama + " " + gelar); 
console.log(`Halo, ${nama} ${gelar}!`); 

7. Operator Ternary (?)

Singkatan dari if ... else.
let umur = 18;
let status = (umur >= 17) ? "Dewasa" : "Anak-anak";
console.log(status); 



