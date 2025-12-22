function toggleMenu() {
    document.querySelector('.nav-links')
        .classList.toggle('menu-active');
}

function handleSubmit(e) {
    e.preventDefault();

    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('thankYouMessage').style.display = 'block';
}
