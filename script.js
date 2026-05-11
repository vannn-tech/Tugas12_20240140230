function tampilkanData(){

    // mengambil data input
    let nama = document.getElementById("nama").value;
    let nim = document.getElementById("nim").value;
    let prodi = document.getElementById("prodi").value;
    let tanggal = document.getElementById("tanggal").value;

    // menampilkan data
    document.getElementById("hasilNama").innerHTML =
    "Nama : " + nama;

    document.getElementById("hasilNim").innerHTML =
    "NIM : " + nim;

    document.getElementById("hasilProdi").innerHTML =
    "Prodi : " + prodi;

    document.getElementById("hasilTanggal").innerHTML =
    "Tanggal Lahir : " + tanggal;
}