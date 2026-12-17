// Variabel untuk transformasi
let tx = 0, ty = 0;      // Translasi (posisi)
let angle = 0;           // Rotasi (radian)
let s = 1;               // Skala
let flipX = 1;           // Refleksi horizontal (1 = normal, -1 = terbalik)
let shearAmt = 0;        // Kemiringan (Shear)

function setup() {
  createCanvas(800, 600);
  tx = width / 2;
  ty = height / 2;
}

function draw() {
  background(220, 235, 250); // Warna langit biru muda

  // Menampilkan petunjuk kontrol di layar
  fill(0);
  noStroke();
  textSize(14);
  text("Kontrol Keyboard:", 20, 25);
  text("W, A, S, D : Gerak (Translasi)", 20, 45);
  text("R : Putar (Rotasi)", 20, 65);
  text("+ / - : Perbesar / Perkecil (Skala)", 20, 85);
  text("X : Cermin Horizontal (Refleksi)", 20, 105);
  text("H : Kemiringan (Shear)", 20, 125);
  text("Space : Reset Posisi", 20, 145);

  // Simpan state koordinat sebelum transformasi
  push();

  // Terapkan 5 transformasi geometri
  translate(tx, ty);       // 1. Translasi
  rotate(angle);           // 2. Rotasi
  scale(s * flipX, s);     // 3. Skala & 4. Refleksi Horizontal
  shearX(shearAmt);        // 5. Kemiringan (Shear)

  // Gambar Objek Pesawat Sederhana (titik pusat di 0,0)
  gambarPesawat();

  // Kembalikan state koordinat
  pop();
}

function gambarPesawat() {
  stroke(30);
  strokeWeight(2);

  // Sayap (Segitiga besar di belakang badan)
  fill(70, 130, 180);
  triangle(-20, 0, -50, -70, 10, 0); // Sayap atas
  triangle(-20, 0, -50, 70, 10, 0);  // Sayap bawah

  // Ekor (Segitiga kecil di belakang)
  fill(50, 100, 150);
  triangle(-60, 0, -85, -30, -50, 0); // Ekor atas
  triangle(-60, 0, -85, 30, -50, 0);  // Ekor bawah

  // Badan pesawat (Persegi panjang)
  fill(240, 240, 240);
  rectMode(CENTER);
  rect(0, 0, 120, 30, 5);

  // Moncong pesawat (Segitiga di depan)
  fill(200, 50, 50);
  triangle(60, -15, 60, 15, 100, 0);

  // Jendela kokpit (Persegi panjang kecil)
  fill(100, 200, 255);
  rect(35, 0, 20, 12, 3);
}

// Fungsi untuk mendeteksi tombol keyboard
function keyPressed() {
  let kecepatan = 15;

  // W, A, S, D: Translasi
  if (key === 'w' || key === 'W') ty -= kecepatan;
  if (key === 's' || key === 'S') ty += kecepatan;
  if (key === 'a' || key === 'A') tx -= kecepatan;
  if (key === 'd' || key === 'D') tx += kecepatan;

  // R: Rotasi
  if (key === 'r' || key === 'R') angle += radians(15);

  // + dan -: Skala
  if (key === '+' || key === '=') s += 0.1;
  if (key === '-' || key === '_') s = max(0.2, s - 0.1); // agar tidak hilang/terbalik

  // X: Refleksi horizontal
  if (key === 'x' || key === 'X') flipX *= -1;

  // H: Kemiringan (Shear)
  if (key === 'h' || key === 'H') shearAmt += 0.15;

  // Tambahan: Spasi untuk reset ke awal
  if (key === ' ') {
    tx = width / 2;
    ty = height / 2;
    angle = 0;
    s = 1;
    flipX = 1;
    shearAmt = 0;
  }
}
