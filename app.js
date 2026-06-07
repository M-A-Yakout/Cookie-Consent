const clickBtn = document.querySelector('button');
const cardCookies = document.querySelector('.card');
const overlay = document.querySelector('.overlay');

clickBtn.addEventListener('click', function () {
    cardCookies.style.display = 'none';
    window.localStorage.setItem('cookies', true);
    overlay.classList.add("hidden");
})