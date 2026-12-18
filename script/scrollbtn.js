const btn = document.getElementById('bttop');
window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 200);
});
btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});