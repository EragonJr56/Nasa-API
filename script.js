$(document).ready(function () {
    $("#loadData").on("click", function () {
      let date = $("#date").val();
      if (!date) {
        alert("Silakan pilih tanggal terlebih dahulu!");
        return;
      }
  
      // API NASA APOD
      let apiKey = "Vpf2gyElF3LiTCTYgkXdADjVsckwu9DFvVMocO0b"; // ganti dengan API key NASA jika punya
      let url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;
  
      $.getJSON(url, function (data) {
        $("#title").text(data.title);
        $("#description").text(data.explanation);
        $("#apodDate").text(`Tanggal: ${data.date} | Hak Cipta: ${data.copyright || "Unknown"}`);
  
        if (data.media_type === "image") {
          $("#apodImage").attr("src", data.url).show();
          $("#apodVideo").hide();
        } else if (data.media_type === "video") {
          $("#apodVideo").attr("src", data.url).show();
          $("#apodImage").hide();
        }
      }).fail(function () {
        alert("Gagal memuat data. Coba tanggal lain.");
      });
    });
  });
  