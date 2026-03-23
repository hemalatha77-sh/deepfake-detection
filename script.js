// Show username
document.getElementById("username").innerText =
  localStorage.getItem("userName");

// Image Detection
function checkImage() {
  const resultText = document.getElementById("imageResult");

  resultText.innerHTML = '<div class="loader"></div>';

  setTimeout(() => {
    const isFake = Math.random() > 0.5;
    const confidence = Math.floor(Math.random() * 40) + 60;

    resultText.innerHTML = `
      <b>${isFake ? "Deepfake ❌" : "Real Image ✅"}</b> (${confidence}%)

      <div class="risk-bar">
        <div class="risk-fill" style="width:${confidence}%"></div>
      </div>
    `;
  }, 2000);
}
// URL Detection
 function checkURL() {
  const input = document.getElementById("urlInput").value.toLowerCase();
  const resultText = document.getElementById("urlResult");

  resultText.innerHTML = '<div class="loader"></div>';

  setTimeout(() => {
    let score = 0;

    if (input.includes("fake") || input.includes("hack")) score += 40;
    if (input.includes("bit.ly") || input.includes("tinyurl")) score += 30;
    if (input.startsWith("http://")) score += 20;

    const confidence = Math.min(100, 60 + score);

    resultText.innerHTML = `
      <b>${score >= 40 ? "⚠️ Malicious URL" : "✅ Safe URL"}</b> (${confidence}%)

      <div class="risk-bar">
        <div class="risk-fill" style="width:${confidence}%"></div>
      </div>
    `;
  }, 1500);
}
function toggleDark() {
  document.body.classList.toggle("dark");
}