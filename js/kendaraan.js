const API_URL = getApiUrl('KENDARAAN');

$(document).ready(function () {
    // Cek koneksi API saat halaman dimuat
    checkApiConnection()
        .done(function() {
            console.log("API connection successful");
            loadData();
        })
        .fail(function() {
            console.warn("API health check failed, trying to load data anyway");
            loadData();
        });
});

function loadData() {
    $("#loadingIndicator").show();
    $("#mainContent").hide();
    
    $.get(API_URL)
        .done(function (data) {
            let rows = "";
            data.forEach(k => {
                rows += `
                    <tr>
                        <td>${k.nomorRegistrasi}</td>
                        <td>${k.namaPemilik}</td>
                        <td>${k.merkKendaraan ?? ''}</td>
                        <td>
                            <button class="btn btn-warning btn-sm"
                                onclick="editData('${k.nomorRegistrasi}')">Edit</button>
                            <button class="btn btn-danger btn-sm"
                                onclick="deleteData('${k.nomorRegistrasi}')">Delete</button>
                        </td>
                    </tr>`;
            });
            $("#tableData").html(rows);
        })
        .fail(function (xhr, status, error) {
            console.error("Error loading data:", error);
            alert("Gagal memuat data. Pastikan server API berjalan di " + API_URL);
            $("#tableData").html('<tr><td colspan="4" class="text-center text-danger">Gagal memuat data</td></tr>');
        })
        .always(function() {
            $("#loadingIndicator").hide();
            $("#mainContent").show();
        });
}

function deleteData(id) {
    if (confirm("Anda yakin menghapus data " + id + " ?")) {
        $.ajax({
            url: API_URL + "/" + id,
            type: "DELETE",
            success: function () {
                alert("Data berhasil dihapus");
                loadData();
            },
            error: function (xhr, status, error) {
                console.error("Error deleting data:", error);
                alert("Gagal menghapus data: " + (xhr.responseJSON?.message || error));
            }
        });
    }
}
    
function addData() {
    window.location.href = "form.html";
}

function editData(id) {
    window.location.href = "form.html?id=" + id;
}
