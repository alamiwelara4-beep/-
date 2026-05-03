/* ===== تنبيهات ترحيب ===== */
function showAlert() {
    alert('أهلا وسهلا بكم في موقع Loving Homes!');
}

/* ===== تكبير وتصغير كل النصوص ===== */
function changeTextSize(factor) {
    const contentElements = document.querySelectorAll('.content h2, .content p');
    contentElements.forEach(el => {
        el.style.fontSize = factor + "em";
    });
}

/* ===== قراءة النصوص لكل المحتوى ===== */
let speech;
function readText() {
    const content = document.querySelector('.content');
    if(content) {
        speech = new SpeechSynthesisUtterance(content.innerText);
        speech.lang = "ar-SA";
        window.speechSynthesis.speak(speech);
    }
}
function stopReading() {
    window.speechSynthesis.cancel();
}

/* ===== زر الحجز أو الانتقال ===== */
function goToContact() {
    window.location.href = "الاتصال والمساعدة.html";
}
function playExternalAudio() {
    // ضع هنا رابط الصوت المباشر (mp3 أو wav)
    let audio = new Audio("https://www.example.com/audio/bark.mp3");
    audio.play();
}