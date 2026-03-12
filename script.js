function tambahData() {
  let nama = document.getElementById("nama").value;
  let tahun = document.getElementById("tahun").value;

  if (nama === "" || tahun === "") {
    alert("Data harus diisi");
    return;
  }

  let tabel = document.getElementById("tabel");

  let row = tabel.insertRow();

  let cell1 = row.insertCell(0);
  let cell2 = row.insertCell(1);
  let cell3 = row.insertCell(2);
  let cell4 = row.insertCell(3);

  cell1.innerHTML = nama;
  cell2.innerHTML = tahun;
  cell3.innerHTML = "Belum Dilacak";

  cell4.innerHTML = "<button onclick='lacakAlumni(this)'>Lacak</button>";

  document.getElementById("nama").value = "";
  document.getElementById("tahun").value = "";
}

function lacakAlumni(button) {
  let row = button.parentNode.parentNode;
  let statusCell = row.cells[2];

  let statusList = ["Teridentifikasi", "Perlu Verifikasi", "Belum Ditemukan"];

  let randomStatus = statusList[Math.floor(Math.random() * statusList.length)];

  statusCell.innerHTML = randomStatus;
}

function simpanData() {
  let nama = document.getElementById("nama").value;
  let tahun = document.getElementById("tahun").value;
  let pekerjaan = document.getElementById("pekerjaan").value;
  let perusahaan = document.getElementById("perusahaan").value;

  if (nama === "" || tahun === "" || pekerjaan === "" || perusahaan === "") {
    alert("Semua data harus diisi!");
    return;
  }

  let data = JSON.parse(localStorage.getItem("alumni")) || [];

  data.push({
    nama: nama,
    tahun: tahun,
    pekerjaan: pekerjaan,
    perusahaan: perusahaan,
    status: "Belum Dilacak",
  });

  localStorage.setItem("alumni", JSON.stringify(data));

  alert("Data alumni berhasil disimpan!");

  document.getElementById("nama").value = "";
  document.getElementById("tahun").value = "";
  document.getElementById("pekerjaan").value = "";
  document.getElementById("perusahaan").value = "";
}

function tampilData() {
  let tabel = document.getElementById("tabel");

  let data = JSON.parse(localStorage.getItem("alumni")) || [];

  for (let i = 0; i < data.length; i++) {
    let row = tabel.insertRow();

    row.insertCell(0).innerHTML = data[i].nama;
    row.insertCell(1).innerHTML = data[i].tahun;
    row.insertCell(2).innerHTML = data[i].pekerjaan;
    row.insertCell(3).innerHTML = data[i].perusahaan;
    row.insertCell(4).innerHTML = data[i].status;

    row.insertCell(5).innerHTML =
      "<button onclick='lacak(" + i + ")'>Lacak</button>";
  }
}

function lacak(index) {
  let data = JSON.parse(localStorage.getItem("alumni"));

  let statusList = ["Teridentifikasi", "Perlu Verifikasi", "Belum Ditemukan"];

  data[index].status = statusList[Math.floor(Math.random() * 3)];

  localStorage.setItem("alumni", JSON.stringify(data));

  location.reload();
}

window.onload = tampilData;
