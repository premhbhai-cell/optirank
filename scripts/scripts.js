/*-----------------------------------------------------------------------------------

    Theme Name: UiFolio
    Theme URI: http://
    Description: Creative Agency & Portfolio
    Author: UI-ThemeZ
    Author URI: http://themeforest.net/user/UI-ThemeZ
    Version: 1.0

-----------------------------------------------------------------------------------*/


$(function () {

    "use strict";


    var wind = $(window);


    /* =============================================================================
    -----------------------------  Smooth Scroll nav   -----------------------------
    ============================================================================= */


    $.scrollIt({
        upKey: 38,                // key code to navigate to the next section
        downKey: 40,              // key code to navigate to the previous section
        easing: 'linear',          // the easing function for animation
        scrollTime: 600,          // how long (in ms) the animation takes
        activeClass: 'active',    // class given to the active nav element
        onPageChange: null,       // function(pageIndex) that is called when page is changed
        topOffset: -75            // offste (in px) for fixed top navigation
    });


    /* =============================================================================
    --------------------------------  Navbar Menu   --------------------------------
    ============================================================================= */

    $('.navbar .dropdown').hover(function () {
        $(this).find('.dropdown-menu').addClass('show');
    }, function () {
        $(this).find('.dropdown-menu').removeClass('show')
    });

    $('.navbar .dropdown-item').hover(function () {
        $(this).find('.dropdown-side').addClass('show');
    }, function () {
        $(this).find('.dropdown-side').removeClass('show')
    });

    $(".navbar .search-form").on("click", ".search-icon", function () {

        $(".navbar .search-form").toggleClass("open");

        if ($(".navbar .search-form").hasClass('open')) {

            $(".search-form .close-search").slideDown();

        } else {

            $(".search-form .close-search").slideUp();
        }
    });

    $(".navbar").on("click", ".navbar-toggler", function () {

        $(".navbar .navbar-collapse").toggleClass("show");
    });

    wind.on("scroll", function () {

        var bodyScroll = wind.scrollTop(),
            navbar = $(".navbar"),
            logo = $(".navbar.change .logo> img");

        if (bodyScroll > 300) {

            navbar.addClass("nav-scroll");
            logo.attr('src', 'assets/imgs/logo-dark.png');

        } else {

            navbar.removeClass("nav-scroll");
            logo.attr('src', 'assets/imgs/logo-light.png');
        }
    });

    function noScroll() {
        window.scrollTo(0, 0);
    }

    $('.navbar .menu-icon').on('click', function () {

        $('.hamenu').addClass("open");

        $('.hamenu').animate({ left: 0 });

    });

    $('.hamenu .close-menu, .one-scroll .menu-links .main-menu > li').on('click', function () {

        $('.hamenu').removeClass("open").delay(300).animate({ left: "-100%" });
        $('.hamenu .menu-links .main-menu .dmenu, .hamenu .menu-links .main-menu .sub-dmenu').removeClass("dopen");
        $('.hamenu .menu-links .main-menu .sub-menu, .hamenu .menu-links .main-menu .sub-menu2').slideUp();

    });

    $('.hamenu .menu-links .main-menu > li').on('mouseenter', function () {
        $(this).removeClass('hoverd').siblings().addClass('hoverd');
    });

    $('.hamenu .menu-links .main-menu > li').on('mouseleave', function () {
        $(this).removeClass('hoverd').siblings().removeClass('hoverd');
    });


    $('.main-menu > li .dmenu').on('click', function () {
        $(this).parent().parent().find(".sub-menu").toggleClass("sub-open").slideToggle();
        $(this).toggleClass("dopen");
    });

    $('.sub-menu > ul > li .sub-dmenu').on('click', function () {
        $(this).parent().parent().find(".sub-menu2").toggleClass("sub-open").slideToggle();
        $(this).toggleClass("dopen");
    });

    /* =============================================================================
    ------------------------------  Parallax Swiper   ------------------------------
    ============================================================================= */


    var parallaxShowCase;
    var parallaxShowCaseOptions = {
        speed: 1500,
        autoplay: {
            delay: 5000,
        },
        parallax: true,
        mousewheel: true,
        loop: true,

        on: {
            init: function () {
                var swiper = this;
                for (var i = 0; i < swiper.slides.length; i++) {
                    $(swiper.slides[i])
                        .find('.bg-img')
                        .attr({
                            'data-swiper-parallax': 0.75 * swiper.width
                        });
                }
            },
            resize: function () {
                this.update();
            }
        },

        pagination: {
            el: '.showcase-full .swiper-pagination',
            clickable: true
        },

        navigation: {
            nextEl: '.showcase-full .swiper-button-next',
            prevEl: '.showcase-full .swiper-button-prev'
        }
    };
    parallaxShowCase = new Swiper('.showcase-full .parallax-slider-full', parallaxShowCaseOptions);


    /* =============================================================================
    ------------------------------  Swiper slider   -----------------------------
    ============================================================================= */

    var testim1 = new Swiper(".testimonials-ds .testim-swiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        speed: 1500,
        autoplay: {
            delay: 5000,
        },
        loop: true,
        pagination: {
            el: ".testimonials-ds .swiper-pagination",
            clickable: true,
        },
    });

    var testim2 = new Swiper(".testim-style2 .testim-swiper", {
        slidesPerView: 4,
        spaceBetween: 10,
        speed: 1500,
        autoplay: {
            delay: 5000,
        },
        loop: true,
        pagination: {
            el: ".testim-style2 .swiper-pagination",
            clickable: true,
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 4,
            },
        },
    });

    var testim3 = new Swiper(".testim-style3 .testim-swiper", {
        effect: "cards",
        grabCursor: true,
        autoplay: {
            delay: 4000,
        },
        lazy: {
            loadPrevNext: true,
        },
        navigation: {
            nextEl: '.testim-style3 .swiper-button-next',
            prevEl: '.testim-style3 .swiper-button-prev',
        },
        keyboard: {
            enabled: true,
            onlyInViewport: false,
        }
    });

    var swiper1 = new Swiper('.blog-style1 .swiper-container', {
        slidesPerView: 2,
        spaceBetween: 30,
        speed: 1500,
        pagination: {
            el: ".blog-style1 .swiper-pagination",
            type: "fraction",
        },
        navigation: {
            nextEl: '.blog-style1 .swiper-button-next',
            prevEl: '.blog-style1 .swiper-button-prev',
        },
        mousewheel: false,
        keyboard: true,
        autoplay: {
            delay: 5000,
        },
        lazy: {
            loadPrevNext: true,
        },
        loop: true,
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 4,
            },
        },
    });

    var swiper2 = new Swiper('.blog-style2 .swiper-container', {
        slidesPerView: 2,
        spaceBetween: 30,
        speed: 1500,
        pagination: {
            el: ".blog-style2 .swiper-pagination",
            type: "bullets",
            clickable: true,
        },
        mousewheel: false,
        keyboard: true,
        autoplay: {
            delay: 5000,
        },
        lazy: {
            loadPrevNext: true,
        },
        loop: true,
        breakpoints: {
            0: {
                slidesPerView: 1.4,
                centeredSlides: true,
                spaceBetween: 20,
            },
            640: {
                slidesPerView: 1.4,
                centeredSlides: true,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2,
                centeredSlides: false,
            },
            1024: {
                slidesPerView: 4,
                centeredSlides: false,
            },
        },
    });

    if (document.querySelector('.gk-courses-swiper')) {
        var swiperCourses = new Swiper('.gk-courses-swiper', {
            slidesPerView: 3,
            spaceBetween: 30,
            speed: 1500,
            pagination: {
                el: ".gk-courses-swiper .swiper-pagination",
                type: "bullets",
                clickable: true,
            },
            autoplay: {
                delay: 4000,
            },
            loop: true,
            breakpoints: {
                0: {
                    slidesPerView: 1.4,
                    centeredSlides: true,
                    spaceBetween: 20,
                },
                640: {
                    slidesPerView: 1.4,
                    centeredSlides: true,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    centeredSlides: false,
                    spaceBetween: 30,
                },
                1024: {
                    slidesPerView: 3,
                    centeredSlides: false,
                    spaceBetween: 30,
                },
                1200: {
                    slidesPerView: 4,
                    centeredSlides: false,
                    spaceBetween: 30,
                },
            },
        });
    }

    // thumb slider
    var portfolioThumbSlider = new Swiper('.testim-style1 .thumb-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        // centeredSlides: true,
        speed: 2000,
        // watchSlidesProgress: true,
        navigation: {
            nextEl: '.testim-style1 .swiper-button-next',
            prevEl: '.testim-style1 .swiper-button-prev',
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
        },
        mousewheel: false,
        keyboard: true,
        loop: true,
        allowTouchMove: false,
        a11y: false,
    });

    // main slider
    var portfolioMainSlider = new Swiper('.testim-style1 .main-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        centeredSlides: true,
        speed: 2000,
        pagination: {
            el: '.testim-style1 .swiper-pagination',
            type: 'fraction',
        },
        navigation: {
            nextEl: '.testim-style1 .swiper-button-next',
            prevEl: '.testim-style1 .swiper-button-prev',
        },
        mousewheel: false,
        keyboard: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
        },
        loop: true,
        // thumbs: {
        //     swiper: portfolioThumbSlider
        // },
        allowTouchMove: false,
        a11y: false,
    });


    var swiper = new Swiper(".hero-swiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        spaceBetween: 10,
        loop: true,
        loopedSlides: 8,
        coverflowEffect: {
            rotate: 80,
            depth: -100,
            modifier: .2,
            scale: 1.2,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });


    /* =============================================================================
    ------------------------------  Interactive work   -----------------------------
    ============================================================================= */

    $('.inter-links-center .links-text li').on('mouseenter', function () {
        var tab_id = $(this).attr('data-tab');
        $('.links-text li').removeClass('current');
        $(this).addClass('current');

        $('.links-img .img').removeClass('current');
        $("#" + tab_id).addClass('current');

        if ($(this).hasClass('current')) {
            return false;
        }
    });

    $('.inter-links-center .links-text li').on('mouseleave', function () {
        $('.links-text li').removeClass('current');
        $('.links-img .img').removeClass('current');
    });


    $('.inter-links-center .links-text li').on('mouseenter', function () {
        $(this).removeClass('no-active').siblings().addClass('no-active');
    });

    $('.inter-links-center .links-text li').on('mouseleave', function () {
        $('.inter-links-center .links-text li').removeClass('no-active');
    });


    /* =============================================================================
    ------------------------------  Interactive work   -----------------------------
    ============================================================================= */

    $('.inter-fixed-text .links-img .img').on('mouseenter', function () {
        var tab_id = $(this).attr('data-tab');
        $('.links-img .img').removeClass('current');
        $(this).addClass('current');

        $('.links-text li').removeClass('current');
        $("#" + tab_id).addClass('current');

        if ($(this).hasClass('current')) {
            return false;
        }
    });

    $('.inter-fixed-text .links-img .img').on('mouseleave', function () {
        $('.links-text li').removeClass('current');
        $('.links-img .img').removeClass('current');
    });



    /* =============================================================================
   ------------------------------  Cards   ------------------------------
   ============================================================================= */

    $(function () {
        var width = $(window).width();
        if (width > 991) {

            "use strict";

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".services-style4 .sec-head",
                    start: "center center",
                    endTrigger: ".services-style4",
                    end: "bottom bottom",
                    pin: true,
                    pinSpacing: false
                }
            });

            $(function () {
                let cards = gsap.utils.toArray(".cards .card-item");

                let stickDistance = 0;

                let firstCardST = ScrollTrigger.create({
                    trigger: cards[0],
                    start: "center center"
                });

                let lastCardST = ScrollTrigger.create({
                    trigger: cards[cards.length - 1],
                    start: "center center"
                });

                cards.forEach((card, index) => {
                    var scale = 1 - (cards.length - index) * 0;
                    let scaleDown = gsap.to(card, { scale: scale, 'transform-origin': '"50% ' + (lastCardST.start + stickDistance) + '"' });

                    ScrollTrigger.create({
                        trigger: card,
                        start: "center center",
                        end: () => lastCardST.start + stickDistance,
                        pin: true,
                        pinSpacing: false,
                        ease: "none",
                        animation: scaleDown,
                        toggleActions: "restart none none reverse"
                    });
                });
            });

        }
    });


    /* =============================================================================
   ------------------------------  Portfolio Skew   ------------------------------
   ============================================================================= */

    $(function () {
        gsap.utils
            .toArray(".portfolio-style2 .portfolio-slider .item")
            .forEach((item) => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: item,
                        start: "top bottom",
                        end: "bottom+=150% center",
                        scrub: true,
                    },
                });

                tl.from(item, {
                    translateY: "0",
                    rotateX: "-50deg",
                    scale: 0.9,
                    // ease: "power1.inOut"
                    ease: "linear",
                })
                    .to(item, {
                        translateY: "0",
                        rotateX: "50deg",
                        scale: 0.9,
                        // ease: "power1.inOut"
                        ease: "linear",
                    });
            });

        let a = gsap.timeline({
            scrollTrigger: {
                trigger: ".portfolio-style2",
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                pin: ".portfolio-style2 .lg-title",
            },
        });
    });


    /* =============================================================================
   ------------------------------  Data Background   ------------------------------
   ============================================================================= */

    var pageSection = $(".bg-img, section");
    pageSection.each(function (indx) {

        if ($(this).attr("data-background")) {
            $(this).css("background-image", "url(" + $(this).data("background") + ")");
        }
    });

    var pageSectionColor = $(".bg-solid-color, section");
    pageSectionColor.each(function (indx) {

        var color = $(this).attr("data-solid-color");

        if ($(this).attr("data-solid-color")) {
            $(this).css("background-color", color);
        }
    });


    /* =============================================================================
   ------------------------------  Works Fixed head   ------------------------------
   ============================================================================= */

    let a = gsap.timeline({
        scrollTrigger: {
            trigger: ".fix-title-sec",
            start: "top center",
            end: "bottom bottom",
            scrub: true,
            pin: ".fix-title-sec .sec-head-crev",
        },
    })

        .to(".fix-title-sec .sec-head-crev", {
            scale: 1.3,
            opacity: 0,
            ease: 'Linear.easeNone'
        });

    /* =============================================================================
    -----------------------------------  Tabs  -------------------------------------
    ============================================================================= */

    $('#tabs .tab-links').on('click', '.item-link', function () {

        var tab_id = $(this).attr('data-tab');

        $('#tabs .tab-links .item-link').removeClass('current');
        $(this).addClass('current');

        $('.tab-content').hide();
        $("#" + tab_id).show();

    });

    $('#tabs-fade .tab-links').on('click', '.item-link', function () {

        var tab2_id = $(this).attr('data-tab');

        $('#tabs-fade .tab-links .item-link').removeClass('current');
        $(this).addClass('current');

        $('.tab-content').fadeOut();
        $("#" + tab2_id).fadeIn();

    });

    /* ===============================  Accordion Side  =============================== */

    $(".portfolio-crev .item, .portfolio-elegant .item").hover(
        function () {
            $(this).addClass("active");
        },
        function () {
            $(this).removeClass("active");
        }
    );


    /* =============================================================================
    --------------------------------  Accordion  -----------------------------------
    ============================================================================= */

    $(".accordion").on("click", ".title", function () {

        $(this).next().slideDown();

        $(".accordion-info").not($(this).next()).slideUp();

    });

    $(".accordion").on("click", ".accordion-item", function () {

        $(".accordion .accordion-item").removeClass("active");
        $(this).addClass("active");

    });


    /* =============================================================================
    ---------------------------------  Tolltip  ------------------------------------
    ============================================================================= */

    $('[data-tooltip-tit]').hover(function () {
        $('<div class="div-tooltip-tit"></div>').text($(this).attr('data-tooltip-tit')).appendTo('body').fadeIn();
    }, function () {
        $('.div-tooltip-tit').remove();
    }).mousemove(function (e) {
        $('.div-tooltip-tit').css({ top: e.pageY + 10, left: e.pageX + 20 })
    });

    $('[data-tooltip-sub]').hover(function () {
        $('<div class="div-tooltip-sub"></div>').text($(this).attr('data-tooltip-sub')).appendTo('body').fadeIn();
    }, function () {
        $('.div-tooltip-sub').remove();
    }).mousemove(function (e) {
        $('.div-tooltip-sub').css({ top: e.pageY + (-20), left: e.pageX + 30 })
    });


    /* =============================================================================
    -------------------------------  Progress Bar  ---------------------------------
    ============================================================================= */

    wind.on('scroll', function () {
        $(".skill-progress .progres").each(function () {
            var bottom_of_object =
                $(this).offset().top + $(this).outerHeight();
            var bottom_of_window =
                $(window).scrollTop() + $(window).height();
            var myVal = $(this).attr('data-value');
            if (bottom_of_window > bottom_of_object) {
                $(this).css({
                    width: myVal
                });
            }
        });
    });

    /* =============================================================================
    ------------------------------  Parallax Items   -----------------------------
    ============================================================================= */

    // Get the target elements
    const parallaxTargets = document.querySelectorAll('.parallax');

    // Get the mouse position
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', function (event) {
        mouseX = event.clientX;
        mouseY = event.clientY;
    });

    // Update the target elements' position on each animation frame
    let rafId = null;
    function updateParallax() {
        // Loop through each target element
        parallaxTargets.forEach(target => {
            // Get the target's speed
            let speed = target.dataset.speed;

            // Calculate the new position based on the mouse position and speed
            let x = (window.innerWidth / 2 - mouseX) * speed;
            let y = (window.innerHeight / 2 - mouseY) * speed;
            target.style.transform = `translate3d(${x / 10}rem, ${y / 10}rem, 0)`;
        });

        // Schedule the next animation frame
        rafId = requestAnimationFrame(updateParallax);
    }

    // Start the parallax animation
    updateParallax();


    /* =============================================================================
    -----------------------------  Trigger Plugins  --------------------------------
    ============================================================================= */


    /* ========== Sticky ========== */

    $(".sticky-item").stick_in_parent();


    /* ========== YouTubePopUp ========== */

    $("a.vid").YouTubePopUp();


    /* ========== parallaxie ========== */

    $('.parallaxie').parallaxie({
        speed: 0.8,
        size: "cover"
    });


    /* ========== paroller ========== */

    $('.my-paroller').paroller();


    /* ========== magnificPopup ========== */

    $('.popup-img , .gallery').magnificPopup({
        delegate: '.popimg',
        type: 'image',
        gallery: {
            enabled: true
        }
    });


    /* =========== justifiedGallery =========== */

    $('.justified-gallery').justifiedGallery({
        rowHeight: 400,
        lastRow: 'nojustify',
        margins: 15
    });


    /* =========== hover3d =========== */

    $(".hover3d").hover3d({
        selector: ".hover3d-child",
        invert: true
    });


    /* ===========  Splitting  =========== */

    Splitting();

});


/* =============================================================================
-----------------------------  cursor Animation  -----------------------------
============================================================================= */

(function () {
    // const link = document.querySelectorAll('.hover-this');
    // const cursor = document.querySelector('.cursor');
    // const animateit = function (e) {
    //     const hoverAnim = this.querySelector('.hover-anim');
    //     const { offsetX: x, offsetY: y } = e,
    //         { offsetWidth: width, offsetHeight: height } = this,
    //         move = 25,
    //         xMove = x / width * (move * 2) - move,
    //         yMove = y / height * (move * 2) - move;
    //     hoverAnim.style.transform = `translate(${xMove}px, ${yMove}px)`;
    //     if (e.type === 'mouseleave') hoverAnim.style.transform = '';
    // };
    // const editCursor = e => {
    //     const { clientX: x, clientY: y } = e;
    //     cursor.style.left = x + 'px';
    //     cursor.style.top = y + 'px';
    // };
    // link.forEach(b => b.addEventListener('mousemove', animateit));
    // link.forEach(b => b.addEventListener('mouseleave', animateit));
    // window.addEventListener('mousemove', editCursor);

    $("a, .cursor-pointer").hover(
        function () {
            $(".cursor").addClass("cursor-active");
        }, function () {
            $(".cursor").removeClass("cursor-active");
        }
    );


    /* =============================================================================
    -----------------------------  Text Animation  -----------------------------
    ============================================================================= */


    let elements = document.querySelectorAll(".rolling-text");

    elements.forEach((element) => {
        let innerText = element.innerText;
        element.innerHTML = "";

        let textContainer = document.createElement("div");
        textContainer.classList.add("block");

        for (let letter of innerText) {
            let span = document.createElement("span");
            span.innerText = letter.trim() === "" ? "\xa0" : letter;
            span.classList.add("letter");
            textContainer.appendChild(span);
        }

        element.appendChild(textContainer);
        element.appendChild(textContainer.cloneNode(true));
    });

    elements.forEach((element) => {
        element.addEventListener("mouseover", () => {
            element.classList.remove("play");
        });
    });
})();


/* =============================================================================
////////////////////////////////////////////////////////////////////////////////
============================================================================= */

$(window).on("load", function () {


    /* =============================================================================
    ---------------------------------  Preloader  ----------------------------------
    ============================================================================= */

    // Preloader is handled gracefully without body scroll locking


    /* =============================================================================
    ------------------------------  Parallax image  --------------------------------
    ============================================================================= */

    var imageUp = document.getElementsByClassName('thumparallax');
    new simpleParallax(imageUp, {
        delay: 1,
        scale: 1.2
    });

    var imageDown = document.getElementsByClassName('thumparallax-down');
    new simpleParallax(imageDown, {
        orientation: 'down',
        delay: 1,
        scale: 1.2
    });


    /* =============================================================================
    -----------------------------  isotope Masonery   ------------------------------
    ============================================================================= */

    $('.gallery').isotope({
        itemSelector: '.items'
    });

    // isotope
    $('.gallery2').isotope({
        // options
        itemSelector: '.items',
        masonry: {
            // use element for option
            columnWidth: '.width2'
        }
    });

    var $gallery = $('.gallery , .gallery2').isotope();

    $('.filtering').on('click', 'span', function () {
        var filterValue = $(this).attr('data-filter');
        $gallery.isotope({ filter: filterValue });
    });

    $('.filtering').on('click', 'span', function () {
        $(this).addClass('active').siblings().removeClass('active');
    });


    /* =============================================================================
    -----------------------------  Contact Valdition   -----------------------------
    ============================================================================= */

    $('#contact-form').validator();

    $('#contact-form').on('submit', function (e) {
        if (!e.isDefaultPrevented()) {
            var url = "contact.php";

            $.ajax({
                type: "POST",
                url: url,
                data: $(this).serialize(),
                success: function (data) {
                    var messageAlert = 'alert-' + data.type;
                    var messageText = data.message;

                    var alertBox = '<div class="alert ' + messageAlert + ' alert-dismissable"><button type="button" class="close" data-dismiss="alert" aria-hidden="true">&times;</button>' + messageText + '</div>';
                    if (messageAlert && messageText) {
                        $('#contact-form').find('.messages').html(alertBox);
                        $('#contact-form')[0].reset();
                    }
                }
            });
            return false;
        }
    });

});


/* =============================================================================
-----------------------------  Button scroll up   ------------------------------
============================================================================= */

$(document).ready(function () {

    "use strict";

    var progressPath = document.querySelector('.progress-wrap path');
    var pathLength = progressPath.getTotalLength();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
    progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
    var updateProgress = function () {
        var scroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();
        var progress = pathLength - (scroll * pathLength / height);
        progressPath.style.strokeDashoffset = progress;
    }
    updateProgress();
    $(window).scroll(updateProgress);
    var offset = 150;
    var duration = 550;
    jQuery(window).on('scroll', function () {
        if (jQuery(this).scrollTop() > offset) {
            jQuery('.progress-wrap').addClass('active-progress');
        } else {
            jQuery('.progress-wrap').removeClass('active-progress');
        }
    });
    jQuery('.progress-wrap').on('click', function (event) {
        event.preventDefault();
        jQuery('html, body').animate({ scrollTop: 0 }, duration);
        return false;
    })

});


/* =============================================================================
-------------------------------  Wow Animation   -------------------------------
============================================================================= */

wow = new WOW({
    animateClass: 'animated',
    offset: 100
});
wow.init();


/* =============================================================================
////////////////////////////////////////////////////////////////////////////////
============================================================================= */

$(function () {


    "use strict";

    /* =============================================================================
    -------------------------------  Preloader svg   -------------------------------
    ============================================================================= */

    const svg = document.getElementById("svg");
    const tl = gsap.timeline();
    const curve = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
    const flat = "M0 2S175 1 500 1s500 1 500 1V0H0Z";

    tl.to(".loader-wrap-heading .load-text , .loader-wrap-heading .cont", {
        delay: 1.5,
        y: -100,
        opacity: 0,
    });
    tl.to(svg, {
        duration: 0.5,
        attr: { d: curve },
        ease: "power2.easeIn",
    }).to(svg, {
        duration: 0.5,
        attr: { d: flat },
        ease: "power2.easeOut",
    });
    tl.to(".loader-wrap", {
        y: -1500,
    });
    tl.to(".loader-wrap", {
        zIndex: -1,
        display: "none",
    });
    tl.from(
        "header",
        {
            y: 200,
        },
        "-=1.5"
    );
    tl.from(
        "header .container",
        {
            y: 40,
            opacity: 0,
            delay: 0.3,
        },
        "-=1.5"
    );

});


$(function () {
    var width = $(window).width();
    if (width < 991) {

        "use strict";

        $(".navbar .navbar-nav").on("click", ".nav-link", function () {

            $(".navbar .navbar-nav .dropdown .dropdown-menu").removeClass("show");

            $(this).parent().find(".dropdown-menu").addClass("show");
        });
    }
});

// Master Skills That Shape aniamtion code 

document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".serv-style1 .item");

    if (!items.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-in");
                } else {
                    entry.target.classList.remove("animate-in");
                }
            });
        },
        {
            threshold: 0.2,
        }
    );

    items.forEach((item) => observer.observe(item));
});

// Certification Section - scroll animation
document.addEventListener("DOMContentLoaded", function () {
    const section = document.querySelector(".intro-style6");
    if (!section) return;

    const cols = section.querySelectorAll('[class*="col-lg-4"]');
    if (!cols.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-in");
                } else {
                    entry.target.classList.remove("animate-in");
                }
            });
        },
        {
            threshold: 0.25,
        }
    );

    cols.forEach((col) => observer.observe(col));
});

// Process Section - scroll animation
document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".process .item");
    if (!items.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-in");
                } else {
                    entry.target.classList.remove("animate-in");
                }
            });
        },
        {
            threshold: 0.2,
        }
    );

    items.forEach((item) => observer.observe(item));
});

// counters
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.edu-stat-number');
    const animationDuration = 2000; // 2 seconds for the animation to complete

    // Function to animate a single counter
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        let startTime = null;

        const step = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / animationDuration, 1);

            // Easing Function (EaseOutExpo) for a smooth slow-down effect at the end
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            // Calculate current value based on progress
            const currentValue = Math.floor(easeProgress * target);

            // Update DOM
            counter.innerText = currentValue + suffix;

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure it ends perfectly on the target value
                counter.innerText = target + suffix;
            }
        };

        window.requestAnimationFrame(step);
    };

    // Setup Intersection Observer to trigger animation only when section is in view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // Triggers when 30% of the section is visible
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 1. Add bounce class to circles for the drop-down bounce effect
                const circles = document.querySelectorAll('.edu-stat-circle');
                circles.forEach(circle => {
                    circle.classList.add('animate-bounce');
                });

                // 2. Trigger animation for all counters
                counters.forEach(counter => animateCounter(counter));

                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sectionToObserve = document.getElementById('edu-stats-section');

    if (sectionToObserve) {
        observer.observe(sectionToObserve);
    }
});

// faqs 
document.addEventListener('DOMContentLoaded', () => {
    // --- NUCLEAR STICKY OVERRIDE FOR EXTERNAL WEBSITES ---
    const forceStickyFix = () => {
        let parentEl = document.querySelector('.gk-faq-master-container');
        if (!parentEl) return;

        parentEl = parentEl.parentElement;
        while (parentEl && parentEl.tagName !== 'BODY' && parentEl.tagName !== 'HTML') {
            const style = window.getComputedStyle(parentEl);
            // Using 'clip' instead of 'hidden' to prevent layout breakages and fix sticky scroll
            if (style.overflow === 'hidden') parentEl.style.setProperty('overflow', 'clip', 'important');
            if (style.overflowX === 'hidden') parentEl.style.setProperty('overflow-x', 'clip', 'important');
            if (style.overflowY === 'hidden') parentEl.style.setProperty('overflow-y', 'clip', 'important');

            parentEl = parentEl.parentElement;
        }

        // Ensure body and HTML don't have overflow-x: hidden that kills sticky behavior
        if (window.getComputedStyle(document.body).overflowX === 'hidden') {
            document.body.style.setProperty('overflow-x', 'clip', 'important');
        }
        if (window.getComputedStyle(document.documentElement).overflowX === 'hidden') {
            document.documentElement.style.setProperty('overflow-x', 'clip', 'important');
        }
    };

    // Run immediately
    forceStickyFix();
    // Run on window load to catch delayed CSS
    window.addEventListener('load', forceStickyFix);
    // Run intervals to beat heavy page builders that apply classes late via JS
    setTimeout(forceStickyFix, 1000);
    setTimeout(forceStickyFix, 2500);
    setTimeout(forceStickyFix, 5000);

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.gk-faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.gk-faq-btn');
        if (!questionBtn) return;

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('is-active');

            // Close all other accordions
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('is-active');
                const oBtn = otherItem.querySelector('.gk-faq-btn');
                if (oBtn) {
                    oBtn.setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current accordion
            if (!isActive) {
                item.classList.add('is-active');
                questionBtn.setAttribute('aria-expanded', 'true');
            }
        });
    });
});

// certification

(function () {
    var section = document.currentScript.previousElementSibling;
    var track = document.getElementById('gkCertTrack');
    var dots = document.querySelectorAll('#gkCertDots .gk-cert-dot');
    var cards = track ? Array.prototype.slice.call(track.children) : [];
    if (!track || !cards.length) return;

    /* ---- scroll-reveal for header + cards ---- */
    var revealTargets = document.querySelectorAll('.gk-cert-reveal');
    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });
    revealTargets.forEach(function (el) {
        revealObserver.observe(el);
    });

    /* ---- active-dot tracking as user swipes ---- */
    var dotObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var index = cards.indexOf(entry.target);
                dots.forEach(function (d, i) {
                    d.classList.toggle('is-active', i === index);
                });
                currentIndex = index;
            }
        });
    }, {
        root: track,
        threshold: 0.6
    });
    cards.forEach(function (card) {
        dotObserver.observe(card);
    });

    dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () {
            goTo(i);
            pauseAutoplay();
        });
    });

    /* ---- mobile-only autoplay slider ---- */
    var mobileQuery = window.matchMedia('(max-width: 720px)');
    var currentIndex = 0;
    var autoplayTimer = null;
    var resumeTimer = null;

    function goTo(index) {
        var card = cards[index];
        if (!card || !track) return;

        // Sirf track ka horizontal scroll set karo — page/vertical scroll touch nahi hoga
        var targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
        track.scrollTo({
            left: targetLeft,
            behavior: 'smooth'
        });
    }

    function startAutoplay() {
        stopAutoplay();
        if (!mobileQuery.matches) return;
        autoplayTimer = setInterval(function () {
            currentIndex = (currentIndex + 1) % cards.length;
            goTo(currentIndex);
        }, 3200);
    }

    function stopAutoplay() {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    }

    function pauseAutoplay() {
        stopAutoplay();
        if (resumeTimer) clearTimeout(resumeTimer);
        resumeTimer = setTimeout(startAutoplay, 6000);
    }

    ['touchstart', 'pointerdown'].forEach(function (evt) {
        track.addEventListener(evt, pauseAutoplay, {
            passive: true
        });
    });

    mobileQuery.addEventListener ? mobileQuery.addEventListener('change', startAutoplay) :
        mobileQuery.addListener(startAutoplay);

    startAutoplay();
})();

// downlaod app section aniamtion trigger

(function () {
    var section = document.querySelector('.gk-appdl');
    if (!section || !('IntersectionObserver' in window)) return;

    var animated = section.querySelectorAll(
        '.gk-appdl__eyebrow, .gk-appdl__heading, .gk-appdl__subtext, .gk-appdl__stats, .gk-appdl__badges, .gk-appdl__phone-wrap, .gk-appdl__chip'
    );

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animated.forEach(function (el) {
                    el.style.animationPlayState = 'running';
                });
                io.disconnect();
            }
        });
    }, {
        threshold: 0.25
    });

    io.observe(section);
})();

// Product quantity increase dec
document.querySelectorAll('.prod-qty-box').forEach(function (box) {
    const input = box.querySelector('.prod-qty-input');

    box.querySelector('.prod-qty-minus').addEventListener('click', function () {
        let val = parseInt(input.value) || 1;
        if (val > 1) input.value = val - 1;
    });
    box.querySelector('.prod-qty-plus').addEventListener('click', function () {
        let val = parseInt(input.value) || 1;
        input.value = val + 1;
    });
    input.addEventListener('keydown', function (e) {
        e.preventDefault();
    });
});

//  hero section

document.querySelectorAll('.hp-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        ripple.className = 'hp-ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
    });
});

// Animated count-up for the 90% badge
(function countUp() {
    const el = document.getElementById('hpPercent');
    let val = 0;
    const target = 90;
    const step = () => {
        val += 2;
        if (val >= target) {
            el.textContent = target + '%';
            return;
        }
        el.textContent = val + '%';
        requestAnimationFrame(() => setTimeout(step, 20));
    };
    setTimeout(step, 900);
})();

// header cards animation in mobile
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(
        ".cards-wrapper .d-flex.d-lg-none .col-lg-3 .item"
    );

    if (!cards.length) return;

    function isMobileView() {
        return window.innerWidth <= 991;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            if (!isMobileView()) return; // desktop pe kuch mat karo

            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-in");
                } else {
                    entry.target.classList.remove("animate-in"); // viewport se bahar jate hi reset
                }
            });
        }, {
        threshold: 0.2,
    }
    );

    cards.forEach((card) => observer.observe(card));
});

//  Course details faq

document.addEventListener('DOMContentLoaded', function () {
    const faqItems = document.querySelectorAll('.gk-faq-item');

    faqItems.forEach(item => {
        const questionHeader = item.querySelector('.gk-faq-question');
        if (!questionHeader) return;

        questionHeader.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            const answerWrapper = item.querySelector('.gk-faq-answer-wrapper');

            // Close all other open items
            document.querySelectorAll('.gk-faq-item.active').forEach(activeItem => {
                if (activeItem !== item) {
                    activeItem.classList.remove('active');
                    const activeAnswer = activeItem.querySelector('.gk-faq-answer-wrapper');
                    if (activeAnswer) {
                        activeAnswer.style.maxHeight = '0px';
                        activeAnswer.style.opacity = '0';
                    }
                }
            });

            // Toggle current item
            if (isActive) {
                // Close it
                item.classList.remove('active');
                if (answerWrapper) {
                    answerWrapper.style.maxHeight = '0px';
                    answerWrapper.style.opacity = '0';
                }
            } else {
                // Open it
                item.classList.add('active');
                // Use scrollHeight to get the exact height needed dynamically
                if (answerWrapper) {
                    answerWrapper.style.maxHeight = (answerWrapper.scrollHeight > 0 ? answerWrapper.scrollHeight : 500) + 'px';
                    answerWrapper.style.opacity = '1';
                }
            }
        });
    });

    // Ensure the first item (set to active by default) has its height and opacity initialized correctly
    const firstActiveItem = document.querySelector('.gk-faq-item.active');
    if (firstActiveItem) {
        const answerWrapper = firstActiveItem.querySelector('.gk-faq-answer-wrapper');
        if (answerWrapper) {
            answerWrapper.style.maxHeight = (answerWrapper.scrollHeight > 0 ? answerWrapper.scrollHeight : 500) + 'px';
            answerWrapper.style.opacity = '1';
        }
    }
});

// Course content slider
function gkInitCoursesCarousel() {
    const track = document.getElementById('gkTrack');
    const dotsWrap = document.getElementById('gkDots');
    const prevBtn = document.getElementById('gkPrevBtn');
    const nextBtn = document.getElementById('gkNextBtn');
    const viewport = document.querySelector('.gk-courses-viewport');

    if (!track || !dotsWrap || !prevBtn || !nextBtn || !viewport) return;

    const originalCards = Array.from(track.children);
    const total = originalCards.length;
    if (total === 0) return;

    const REPEATS = 3;
    const cloneCount = total * REPEATS;

    // Clone banate waqt: id hatao, animation/reveal attributes hatao, visible force karo
    function makeClone(card) {
        const c = card.cloneNode(true);
        c.classList.add('gk-clone');
        c.setAttribute('aria-hidden', 'true');
        [c, ...c.querySelectorAll('*')].forEach(el => {
            el.removeAttribute('id');
            el.removeAttribute('data-aos');
            el.removeAttribute('data-aos-delay');
            el.classList.remove('aos-init', 'aos-animate');
        });
        return c;
    }

    for (let r = 0; r < REPEATS; r++) track.append(...originalCards.map(makeClone));
    for (let r = 0; r < REPEATS; r++) track.prepend(...originalCards.map(makeClone));

    originalCards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'gk-courses-dot' + (i === 0 ? ' gk-active' : '');
        dot.setAttribute('aria-label', 'Go to course ' + (i + 1));
        dot.addEventListener('click', () => goToReal(i));
        dotsWrap.appendChild(dot);
    });
    const dotEls = Array.from(dotsWrap.children);

    let index = cloneCount;
    let cardWidth = 0;
    let autoplayTimer = null;
    let animating = false;
    let fallbackTimer = null;
    const AUTOPLAY_MS = 3200;

    function measure() {
        const firstCard = track.children[0];
        if (!firstCard) return;
        const style = getComputedStyle(track);
        const parsedGap = parseFloat(style.columnGap || style.gap);
        const gap = isNaN(parsedGap) ? 26 : parsedGap;
        const w = firstCard.getBoundingClientRect().width;
        if (w > 0) cardWidth = w + gap;   // 0 width par purani value rakho
    }

    function setTransform(withTransition) {
        track.classList.toggle('gk-no-transition', !withTransition);
        track.style.transform = `translateX(-${index * cardWidth}px)`;
        if (!withTransition) void track.offsetWidth; // reflow force: reset ke turant baad animation glitch na ho
    }

    function updateDots() {
        const realIndex = ((index - cloneCount) % total + total) % total;
        dotEls.forEach((d, i) => d.classList.toggle('gk-active', i === realIndex));
    }

    function getDuration() {
        const d = parseFloat(getComputedStyle(track).transitionDuration) || 0;
        return d * 1000;
    }

    // Index ko hamesha original set ke andar wapas le aao
    function normalize() {
        if (index >= cloneCount + total) index -= total;
        else if (index < cloneCount) index += total;
        // agar kisi wajah se bahut door chala gaya ho
        index = cloneCount + (((index - cloneCount) % total) + total) % total;
        setTransform(false);
    }

    function finish() {
        clearTimeout(fallbackTimer);
        animating = false;
        normalize();
    }

    function step(delta) {
        if (animating) finish();          // pichli animation abhi chal rahi ho to pehle usse khatam karo
        animating = true;
        index += delta;
        setTransform(true);
        updateDots();
        // transitionend fire na ho to bhi reset ho jaaye
        fallbackTimer = setTimeout(finish, getDuration() + 100);
    }

    function goNext() { step(1); }
    function goPrev() { step(-1); }

    function goToReal(realIdx) {
        if (animating) finish();
        animating = true;
        index = cloneCount + realIdx;
        setTransform(true);
        updateDots();
        fallbackTimer = setTimeout(finish, getDuration() + 100);
        restartAutoplay();
    }

    track.addEventListener('transitionend', (e) => {
        if (e.target !== track || e.propertyName !== 'transform') return;
        finish();
    });

    function startAutoplay() {
        stopAutoplay();
        autoplayTimer = setInterval(goNext, AUTOPLAY_MS);
    }
    function stopAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
        autoplayTimer = null;
    }
    function restartAutoplay() { startAutoplay(); }

    prevBtn.addEventListener('click', () => { goPrev(); restartAutoplay(); });
    nextBtn.addEventListener('click', () => { goNext(); restartAutoplay(); });

    viewport.addEventListener('mouseenter', stopAutoplay);
    viewport.addEventListener('mouseleave', startAutoplay);

    // Swipe gestures
    let startX = 0;
    let endX = 0;
    let isDragging = false;
    const swipeThreshold = 40;

    function handleSwipe() {
        if (endX < startX - swipeThreshold) {
            goNext();
            restartAutoplay();
        } else if (endX > startX + swipeThreshold) {
            goPrev();
            restartAutoplay();
        }
    }

    viewport.addEventListener('touchstart', e => {
        stopAutoplay();
        startX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener('touchend', e => {
        endX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoplay();
    }, { passive: true });

    viewport.addEventListener('mousedown', e => {
        isDragging = true;
        startX = e.clientX;
        stopAutoplay();
    });

    viewport.addEventListener('mouseup', e => {
        if (!isDragging) return;
        isDragging = false;
        endX = e.clientX;
        handleSwipe();
        startAutoplay();
    });

    viewport.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            startAutoplay();
        }
    });

    // Tab hidden hone par rok do, wapas aane par state fix karo
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            finish();
            startAutoplay();
        }
    });

    function remeasure() {
        measure();
        setTransform(false);
    }
    window.addEventListener('resize', remeasure);
    window.addEventListener('load', remeasure);

    // Card ki width kabhi bhi badle (images/fonts load, mobile address bar) to dobara measure
    if ('ResizeObserver' in window) {
        new ResizeObserver(remeasure).observe(track.children[0]);
    }

    measure();
    setTransform(false);
    updateDots();
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(remeasure);
    }
    startAutoplay();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', gkInitCoursesCarousel);
} else {
    gkInitCoursesCarousel();
}


// Gk Story
(function (window, document) {
    "use strict";

    var DEFAULT_IMAGE_DURATION = 5000; // ms
    var HOLD_THRESHOLD = 180; // ms — isse zyada dabaye rakhoge to pause hoga

    function IGStoryWidget() {
        this.overlay = null;
        this.stage = null;
        this.progressRow = null;
        this.mediaWrap = null;
        this.headerAvatar = null;
        this.headerName = null;
        this.headerTime = null;
        this.closeBtn = null;
        this.loader = null;

        this.stories = [];
        this.currentIndex = 0;
        this.mediaEls = [];
        this.progressFills = [];

        this.isPaused = false;
        this.holdTimer = null;
        this.wasHeld = false;

        this.rafId = null;
        this.segmentStart = 0;
        this.segmentDuration = DEFAULT_IMAGE_DURATION;
        this.elapsedBeforePause = 0;

        this._buildDom();
        this._bindGlobalEvents();
        this.refresh();
    }

    IGStoryWidget.prototype._buildDom = function () {
        var overlay = document.createElement("div");
        overlay.className = "igs-modal-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");

        overlay.innerHTML =
            '<div class="igs-story-stage">' +
            '<div class="igs-progress-row"></div>' +
            '<div class="igs-story-header">' +
            '<img class="igs-header-avatar" src="" alt="">' +
            '<span class="igs-header-name"></span>' +
            '<span class="igs-header-time"></span>' +
            '<button type="button" class="igs-close-btn" aria-label="Close">&times;</button>' +
            "</div>" +
            '<div class="igs-loader"></div>' +
            '<div class="igs-media-wrap">' +
            '<div class="igs-tap-zone igs-tap-prev"></div>' +
            '<div class="igs-tap-zone igs-tap-next"></div>' +
            '<button type="button" class="igs-nav-arrow igs-arrow-left" aria-label="Previous">&#10094;</button>' +
            '<button type="button" class="igs-nav-arrow igs-arrow-right" aria-label="Next">&#10095;</button>' +
            "</div>" +
            "</div>";

        document.body.appendChild(overlay);

        this.overlay = overlay;
        this.stage = overlay.querySelector(".igs-story-stage");
        this.progressRow = overlay.querySelector(".igs-progress-row");
        this.mediaWrap = overlay.querySelector(".igs-media-wrap");
        this.headerAvatar = overlay.querySelector(".igs-header-avatar");
        this.headerName = overlay.querySelector(".igs-header-name");
        this.headerTime = overlay.querySelector(".igs-header-time");
        this.closeBtn = overlay.querySelector(".igs-close-btn");
        this.loader = overlay.querySelector(".igs-loader");

        this.tapPrev = overlay.querySelector(".igs-tap-prev");
        this.tapNext = overlay.querySelector(".igs-tap-next");
        this.arrowLeft = overlay.querySelector(".igs-arrow-left");
        this.arrowRight = overlay.querySelector(".igs-arrow-right");
    };

    IGStoryWidget.prototype._bindGlobalEvents = function () {
        var self = this;

        this.closeBtn.addEventListener("click", function () {
            self.close();
        });

        this.overlay.addEventListener("click", function (e) {
            if (e.target === self.overlay) {
                self.close();
            }
        });

        document.addEventListener("keydown", function (e) {
            if (!self.overlay.classList.contains("igs-open")) return;
            if (e.key === "Escape") self.close();
            if (e.key === "ArrowRight") self.next();
            if (e.key === "ArrowLeft") self.prev();
        });

        this.tapNext.addEventListener("click", function () {
            if (self.wasHeld) {
                self.wasHeld = false;
                return;
            }
            self.next();
        });
        this.tapPrev.addEventListener("click", function () {
            if (self.wasHeld) {
                self.wasHeld = false;
                return;
            }
            self.prev();
        });

        this.arrowRight.addEventListener("click", function () {
            self.next();
        });
        this.arrowLeft.addEventListener("click", function () {
            self.prev();
        });

        // press-and-hold to pause (mouse + touch)
        ["mousedown", "touchstart"].forEach(function (evt) {
            self.mediaWrap.addEventListener(
                evt,
                function () {
                    self.wasHeld = false;
                    self.holdTimer = window.setTimeout(function () {
                        self.wasHeld = true;
                        self.pause();
                    }, HOLD_THRESHOLD);
                },
                { passive: true }
            );
        });

        ["mouseup", "touchend", "mouseleave", "touchcancel"].forEach(function (evt) {
            self.mediaWrap.addEventListener(evt, function () {
                window.clearTimeout(self.holdTimer);
                if (self.isPaused) self.resume();
            });
        });
    };

    // Scan the page for story avatars and attach click handlers.
    // Call this again if you add new avatars to the DOM dynamically.
    IGStoryWidget.prototype.refresh = function () {
        var self = this;
        var avatars = document.querySelectorAll(
            ".igs-avatar:not([data-igs-bound])"
        );
        avatars.forEach(function (avatarEl) {
            avatarEl.setAttribute("data-igs-bound", "true");
            avatarEl.addEventListener("click", function () {
                self._openFromElement(avatarEl);
            });
        });
    };

    // Reads the real <img>/<video> tags inside .igs-story-items
    // and turns them into the internal stories list.
    IGStoryWidget.prototype._readStoriesFromDom = function (avatarEl) {
        var itemsContainer = avatarEl.querySelector(".igs-story-items");
        if (!itemsContainer) return [];

        var children = itemsContainer.querySelectorAll("img, video");
        var stories = [];

        children.forEach(function (el) {
            var isVideo = el.tagName === "VIDEO";
            var durationAttr = el.getAttribute("data-igs-duration");
            stories.push({
                type: isVideo ? "video" : "image",
                src: el.getAttribute("src"),
                duration: durationAttr ? parseInt(durationAttr, 10) : null
            });
        });

        return stories;
    };

    IGStoryWidget.prototype._openFromElement = function (avatarEl) {
        var stories = this._readStoriesFromDom(avatarEl);
        if (!stories.length) {
            console.warn(
                "IGStory: is avatar ke andar .igs-story-items me koi img/video nahi mila",
                avatarEl
            );
            return;
        }

        var name = avatarEl.getAttribute("data-igs-name") || "Story";
        var avatarImg = avatarEl.querySelector(".igs-avatar-img");
        var avatarSrc = avatarImg ? avatarImg.getAttribute("src") : "";

        avatarEl.classList.add("igs-seen");

        this.open(stories, { name: name, avatarSrc: avatarSrc });
    };

    // Public API: open(storiesArray, meta)
    // storiesArray item: { type: "image"|"video", src: "...", duration: 5000|null }
    IGStoryWidget.prototype.open = function (stories, meta) {
        meta = meta || {};
        this.stories = stories;
        this.currentIndex = 0;

        this.headerAvatar.src = meta.avatarSrc || "";
        this.headerName.textContent = meta.name || "Story";
        this.headerTime.textContent = "now";

        this._renderProgressBars();
        this._renderMedia();

        this.overlay.classList.add("igs-open");
        document.body.style.overflow = "hidden";

        this._playSegment(0);
    };

    IGStoryWidget.prototype.close = function () {
        this._stopSegmentTimer();
        this._pauseAllVideos();
        this.overlay.classList.remove("igs-open");
        document.body.style.overflow = "";
    };

    IGStoryWidget.prototype._renderProgressBars = function () {
        var self = this;
        this.progressRow.innerHTML = "";
        this.progressFills = [];

        this.stories.forEach(function () {
            var track = document.createElement("div");
            track.className = "igs-progress-track";
            var fill = document.createElement("div");
            fill.className = "igs-progress-fill";
            track.appendChild(fill);
            self.progressRow.appendChild(track);
            self.progressFills.push({ track: track, fill: fill });
        });
    };

    IGStoryWidget.prototype._renderMedia = function () {
        var self = this;
        this.mediaWrap
            .querySelectorAll(".igs-media")
            .forEach(function (el) {
                el.remove();
            });
        this.mediaEls = [];

        this.stories.forEach(function (story, i) {
            var el;
            if (story.type === "video") {
                el = document.createElement("video");
                el.className = "igs-media";
                el.src = story.src;
                el.muted = false;
                el.playsInline = true;
                el.preload = "metadata";
                el.addEventListener("ended", function () {
                    if (i === self.currentIndex) self.next();
                });
            } else {
                el = document.createElement("img");
                el.className = "igs-media";
                el.src = story.src;
                el.alt = "story";
            }
            // insert before tap zones so tap zones stay on top (z-index handles it too)
            self.mediaWrap.insertBefore(el, self.mediaWrap.firstChild);
            self.mediaEls.push(el);
        });
    };

    IGStoryWidget.prototype._playSegment = function (index) {
        var self = this;
        this._stopSegmentTimer();
        this._pauseAllVideos();

        if (index < 0) {
            this.close();
            return;
        }
        if (index >= this.stories.length) {
            this.close();
            return;
        }

        this.currentIndex = index;

        // mark earlier bars full, later bars empty
        this.progressFills.forEach(function (bar, i) {
            bar.fill.classList.remove("igs-animating");
            bar.track.classList.remove("igs-fill-done");
            if (i < index) {
                bar.track.classList.add("igs-fill-done");
            } else if (i > index) {
                bar.fill.style.width = "0%";
            }
        });

        this.mediaEls.forEach(function (el, i) {
            el.classList.toggle("igs-active", i === index);
        });

        var story = this.stories[index];
        var activeEl = this.mediaEls[index];
        var currentFill = this.progressFills[index].fill;
        currentFill.style.width = "0%";

        var start = function (durationMs) {
            self.segmentDuration = durationMs;
            self.elapsedBeforePause = 0;
            self._animateFill(currentFill, durationMs, 0);
        };

        if (story.type === "video") {
            this.loader.classList.add("igs-show");
            var onReady = function () {
                self.loader.classList.remove("igs-show");
                var durationMs = story.duration || activeEl.duration * 1000 || 15000;
                activeEl.currentTime = 0;
                activeEl.play().catch(function () { });
                start(durationMs);
            };
            if (activeEl.readyState >= 1) {
                onReady();
            } else {
                activeEl.addEventListener("loadedmetadata", onReady, { once: true });
            }
        } else {
            start(story.duration || DEFAULT_IMAGE_DURATION);
        }
    };

    IGStoryWidget.prototype._animateFill = function (fillEl, durationMs, startPct) {
        var self = this;
        var startTime = performance.now() - (startPct / 100) * durationMs;

        fillEl.classList.remove("igs-animating");
        fillEl.style.transition = "none";
        fillEl.style.width = startPct + "%";
        // force reflow so the transition kicks in cleanly next frame
        void fillEl.offsetWidth;

        function step(now) {
            if (self.isPaused) {
                self.rafId = requestAnimationFrame(step);
                return;
            }
            var elapsed = now - startTime;
            var pct = Math.min(100, (elapsed / durationMs) * 100);
            fillEl.style.transition = "none";
            fillEl.style.width = pct + "%";

            if (pct >= 100) {
                self.next();
                return;
            }
            self.rafId = requestAnimationFrame(step);
        }

        this._stopSegmentTimer();
        this.rafId = requestAnimationFrame(step);

        this._currentFillEl = fillEl;
        this._segmentStartTime = startTime;
        this._segmentDurationMs = durationMs;
    };

    IGStoryWidget.prototype._stopSegmentTimer = function () {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    };

    IGStoryWidget.prototype._pauseAllVideos = function () {
        this.mediaEls.forEach(function (el) {
            if (el.tagName === "VIDEO") el.pause();
        });
    };

    IGStoryWidget.prototype.pause = function () {
        if (!this.overlay.classList.contains("igs-open")) return;
        this.isPaused = true;
        var activeEl = this.mediaEls[this.currentIndex];
        if (activeEl && activeEl.tagName === "VIDEO") activeEl.pause();
    };

    IGStoryWidget.prototype.resume = function () {
        this.isPaused = false;
        var activeEl = this.mediaEls[this.currentIndex];
        if (activeEl && activeEl.tagName === "VIDEO") {
            activeEl.play().catch(function () { });
        }
    };

    IGStoryWidget.prototype.next = function () {
        this._playSegment(this.currentIndex + 1);
    };

    IGStoryWidget.prototype.prev = function () {
        this._playSegment(this.currentIndex - 1);
    };

    // expose a single global instance
    function initIGStory() {
        if (window.IGStory) return;
        window.IGStory = new IGStoryWidget();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initIGStory);
    } else {
        initIGStory();
    }
})(window, document);

// preloader

window.addEventListener('load', function () {
    const loader = document.getElementById('gkMainLoader');
    if (loader) {
        // Add class to trigger fade out CSS transition
        loader.classList.add('gk-orbit-hide');

        // Completely remove from DOM to free up memory after transition (600ms)
        setTimeout(() => {
            loader.style.display = 'none';
        }, 1000);
    }
});
