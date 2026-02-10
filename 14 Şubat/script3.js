// Sayfa yüklendiğinde çalışacak ufak tefek işler
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sayfa 3 hazır!");

    // Spotify oynat butonuna basınca şekil değiştirsin (sadece görsel)
    const playBtn = document.querySelector('.play-btn');
    playBtn.addEventListener('click', () => {
        playBtn.textContent = playBtn.textContent === '▶' ? '⏸' : '▶';
    });
});