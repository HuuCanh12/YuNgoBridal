
// Hiệu ứng gallery hiện lên khi cuộn
function revealGalleryOnScroll() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const triggerBottom = window.innerHeight * 0.92;
    galleryItems.forEach(item => {
        const boxTop = item.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            item.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', revealGalleryOnScroll);
window.addEventListener('DOMContentLoaded', revealGalleryOnScroll);

// Xử lý gửi form liên hệ (demo, không gửi thật)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Cảm ơn bạn đã liên hệ YuNgoBridal! Chúng tôi sẽ phản hồi sớm nhất.');
        contactForm.reset();
    });
}
