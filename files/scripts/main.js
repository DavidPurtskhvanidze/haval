document.addEventListener('DOMContentLoaded', () => {
    const swiperHavalM6 = new Swiper('#haval-m-6', {
        speed: 800,
        lidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: false,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            renderBullet: function (index, className) {
                return '<span class="' + className + ' bullet-' + (index + 1) + '"></span>';
            },
        },
    });
    const swiperHavalDargo = new Swiper('#haval-dargo-x', {
        speed: 800,
        lidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: false,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            renderBullet: function (index, className) {
                return '<span class="' + className + ' bullet-' + (index + 1) + '"></span>';
            },
        },
    });
    $('[data-fancybox]').fancybox({
        modal: true
    });
});

