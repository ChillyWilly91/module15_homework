const btn = document.getElementById('alert_btn');



btn.addEventListener('click', function() {
    const heighthWindow = document.documentElement.clientHeight;
    const widthWindow = document.documentElement.clientWidth;
    alert(`Ширина: ${widthWindow}\nВысота: ${heighthWindow}`);
})