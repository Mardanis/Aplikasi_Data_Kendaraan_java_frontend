const API_URL = getApiUrl('KENDARAAN');
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

$(document).ready(function () {
    if (id) {
        $("#nomorRegistrasi").prop("readonly", true);
        loadDetail(id);
    }
});

function loadDetail(id) {
    $.get(API_URL + "/" + id)
        .done(function (data) {
            $("#nomorRegistrasi").val(data.nomorRegistrasi);
            $("#namaPemilik").val(data.namaPemilik);
            $("#alamat").val(data.alamat);
            $("#merkKendaraan").val(data.merkKendaraan);
            $("#tahunPembuatan").val(data.tahunPembuatan);
            $("#kapasitasSilinder").val(data.kapasitasSilinder);
            $("#warnaKendaraan").val(data.warnaKendaraan);
            $("#bahanBakar").val(data.bahanBakar);
        })
        .fail(function (xhr, status, error) {
            console.error("Error loading detail:", error);
            alert("Gagal memuat detail kendaraan: " + (xhr.responseJSON?.message || error));
        });
}
$("#kendaraanForm").submit(function (e) {
    e.preventDefault();

    const data = {
        nomorRegistrasi: $("#nomorRegistrasi").val(),
        namaPemilik: $("#namaPemilik").val(),
        alamat: $("#alamat").val(),
        merkKendaraan: $("#merkKendaraan").val(),
        tahunPembuatan: $("#tahunPembuatan").val(),
        kapasitasSilinder: $("#kapasitasSilinder").val(),
        warnaKendaraan: $("#warnaKendaraan").val(),
        bahanBakar: $("#bahanBakar").val()
    };

    // Validasi sederhana
    if (!data.namaPemilik.trim()) {
        alert("Nama pemilik harus diisi");
        return;
    }

    if (id) {
        // UPDATE
        $.ajax({
            url: API_URL + "/" + id,
            type: "PUT",
            contentType: "application/json",
            data: JSON.stringify(data),
            success: function() {
                alert("Data berhasil diupdate");
                back();
            },
            error: function(xhr, status, error) {
                console.error("Error updating data:", error);
                alert("Gagal mengupdate data: " + (xhr.responseJSON?.message || error));
            }
        });
    } else {
        // CREATE
        $.ajax({
            url: API_URL,
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(data),
            success: function() {
                alert("Data berhasil disimpan");
                back();
            },
            error: function(xhr, status, error) {
                console.error("Error creating data:", error);
                alert("Gagal menyimpan data: " + (xhr.responseJSON?.message || error));
            }
        });
    }
});

function back() {
    window.location.href = "index.html";
}
