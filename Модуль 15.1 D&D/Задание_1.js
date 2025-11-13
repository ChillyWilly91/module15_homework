
const clickBtn = document.getElementById('btn');
const icon1 = document.getElementById('icon_1');
const icon2 = document.getElementById('icon_2');

clickBtn.addEventListener('click', function() {
    if (icon1.style.display !== 'none') {
        icon1.style.display = 'none',
        icon2.style.display = 'block';
    } else {
        icon1.style.display = 'block',
        icon2.style.display = 'none';
    }
})

