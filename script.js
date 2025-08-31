document.addEventListener('DOMContentLoaded', () => {
    const box = document.getElementById('box');
    const animateBtn = document.getElementById('animate-btn');

    function animateBox(scale, color) {
        box.style.transform = `scale(${scale})`;
        box.style.backgroundColor = color;
        return `Box scaled to ${scale} and colored ${color}`;
    }

    function resetBox() {
        box.style.transform = 'scale(1)';
        box.style.backgroundColor = '#ff5733';
    }

    animateBtn.addEventListener('click', () => {
        animateBtn.classList.add('animate-click');
        const message = animateBox(1.5, '#3498db');
        console.log(message);
        setTimeout(() => {
            resetBox();
            animateBtn.classList.remove('animate-click');
        }, 500);
    });

    const cardInner = document.querySelector('.card-inner');
    cardInner.addEventListener('click', () => {
        cardInner.style.transform = cardInner.style.transform === 'rotateY(180deg)' ? 'rotateY(0deg)' : 'rotateY(180deg)';
    });

    const popup = document.getElementById('popup');
    const popupBtn = document.getElementById('popup-btn');

    function showPopup(duration) {
        popup.classList.add('show');
        setTimeout(() => hidePopup(), duration);
    }

    function hidePopup() {
        popup.classList.remove('show');
    }

    popupBtn.addEventListener('click', () => {
        showPopup(2000);
    });
});