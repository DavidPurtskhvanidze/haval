document.addEventListener('DOMContentLoaded', () => {
    const swiperHavalM6 = new Swiper('#haval-m-6 .car-card-slider', {
        speed: 800,
        lidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: false,
        pagination: {
            el: '#haval-m-6 .swiper-pagination',
            clickable: true,
            renderBullet: function (index, className) {
                return '<span class="' + className + ' bullet-' + (index + 1) + '"></span>';
            },
        },
    });
    const swiperHavalDargo = new Swiper('#haval-dargo-x .car-card-slider', {
        speed: 800,
        lidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: false,
        pagination: {
            el: '#haval-dargo-x .swiper-pagination',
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

// Menu
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const burger = document.querySelector('.header-hamburger');
    const burgerClose = document.querySelector('.header-hamburger-close');
    const menu = document.querySelector('.header-links');
    const mq = window.matchMedia('(max-width: 960px)');

    if (!burger || !menu) return;

    // открыть меню
    burger.addEventListener('click', (e) => {
        console.log('wew')
        if (!mq.matches) return;
        e.stopPropagation();
        body.classList.add('drop-down-active');
        console.log('wew')
    });

    // закрыть по кнопке закрытия
    if (burgerClose) {
        burgerClose.addEventListener('click', (e) => {
            if (!mq.matches) return;
            e.stopPropagation();
            body.classList.remove('drop-down-active');
        });
    }

    // закрыть по клику вне меню
    document.addEventListener('click', (e) => {
        if (!mq.matches) return;

        if (
            body.classList.contains('drop-down-active') &&
            !menu.contains(e.target) &&
            !burger.contains(e.target)
        ) {
            body.classList.remove('drop-down-active');
        }
    });

    // если вышли за 960px — принудительно закрываем
    mq.addEventListener('change', (e) => {
        if (!e.matches) {
            body.classList.remove('drop-down-active');
        }
    });
});
// Menu

