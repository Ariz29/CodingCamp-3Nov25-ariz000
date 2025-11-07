document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const birth = document.getElementById("birth").value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const message = document.getElementById("messageText").value;

  const currentTime = new Date().toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "short",
  });

  const output = `
    <p><strong>Waktu Dikirim:</strong> ${currentTime}</p>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${birth}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;

  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = output;
  outputDiv.style.display = "block";

  this.reset(); // Reset form setelah submit
});
