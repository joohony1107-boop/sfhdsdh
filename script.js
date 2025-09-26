document.getElementById('infoBtn').addEventListener('click', function() {
    var info = document.getElementById('moreInfo');
    if (info.style.display === 'none') {
        info.style.display = 'block';
        this.textContent = '隱藏資訊';
    } else {
        info.style.display = 'none';
        this.textContent = '顯示更多資訊';
    }
});