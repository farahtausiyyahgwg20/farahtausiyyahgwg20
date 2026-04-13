function tampilkanJam() {
  const sekarang = new Date();

  const hariList = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const bulanList = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const pasaran = ["Wage","Kliwon","Legi","Pahing","Pon"];

  let hari = hariList[sekarang.getDay()];
  let tanggal = sekarang.getDate();
  let bulan = bulanList[sekarang.getMonth()];
  let tahun = sekarang.getFullYear();

  let jam = sekarang.getHours();
  let menit = sekarang.getMinutes();
  let detik = sekarang.getSeconds();

  // format 2 digit
  jam = jam.toString().padStart(2, "0");
  menit = menit.toString().padStart(2, "0");
  detik = detik.toString().padStart(2, "0");

  // hitung pasaran jawa
  let epoch = new Date(1970, 0, 1);
  let selisihHari = Math.floor((sekarang - epoch) / (1000 * 60 * 60 * 24));
  let indeksPasaran = selisihHari % 5;

  // tampilkan tanggal
  document.getElementById("tanggal").innerHTML =
    `${hari} ${pasaran[indeksPasaran]}, ${tanggal} ${bulan} ${tahun}`;

  // tampilkan jam
  document.getElementById("jam").innerHTML =
    `${jam}<span class='kedip'>:</span>${menit}<span class='kedip'>:</span>${detik}`;
}

// jalanin
setInterval(tampilkanJam, 1000);
tampilkanJam();