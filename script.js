const mobileBtn = document.querySelector('.mobile-btn');
const mobileMenu = document.getElementById('mobileMenu');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});
