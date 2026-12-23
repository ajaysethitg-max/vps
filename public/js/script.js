//* Navbar
$(document).ready(function () {
	$(".menu-icon").click(function () {
		$(".app-header-bar").toggle();
		$(".app-header-menu").toggle();
	});
});

// school_announcements scrooling
$(".scrolling-text").slick({
	speed: 3000,
	autoplay: true,
	autoplaySpeed: 0,
	cssEase: "linear",
	infinite: true,
	slidesToShow: 3,
	slidesToScroll: 1,
	variableWidth: true
});

$(".team_container").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 600,
    arrows: false,
    dots: false,

    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1
            }
        }
    ]
});
// home-first-section Carousel
$('.single-item').slick({
	autoplay: true,
	autoplaySpeed: 2000,
	dots: true,
	arrows: false,
	slidesToShow: 1,
	slidesToScroll: 1,
	focusOnSelect: true,
	infinite: true,
	fade: true,
	pauseOnHover: true
});


// school Facilities scrolling
$(".facilities_scrolling").slick({
	slidesToShow: 4.5,
	slidesToScroll: 1,
	autoplay: true,
	autoplaySpeed: 1000,
	arrows: false,
	dots: false,
	responsive: [
		{
			breakpoint: 1600,
			settings: {
				slidesToShow: 4,
			},
		},
		{

			breakpoint: 1440,
			settings: {
				slidesToShow: 3.5,
			},
		},
		{
			breakpoint: 1200,
			settings: {
				slidesToShow: 3,
			},
		},
		{
			breakpoint: 950,
			settings: {
				slidesToShow: 2.5,
			},
		},
		{
			breakpoint: 800,
			settings: {
				slidesToShow: 2,
			},
		},
		{
			breakpoint: 620,
			settings: {
				slidesToShow: 1.5,
			},
		},
		{
			breakpoint: 480,
			settings: {
				slidesToShow: 1,
			},
		},
	],
});

// all pages first section backgroundImage chnages 
document.addEventListener("DOMContentLoaded", function () {
	let sections = document.querySelectorAll(".common_bg_section");

	sections.forEach(section => {
		let bgImage = section.dataset.bg;
		if (bgImage) {
			section.style.backgroundImage = `url('${bgImage}')`;
		}
	});
});

/* website pop up section  */
$(document).ready(function () {
	$(".website_popup").fadeIn();
	$(".close-btn, .website_popup").click(function (event) {
		if (!$(event.target).closest(".showing_popup").length || $(event.target).hasClass("close-btn")) {
			$(".website_popup").fadeOut();
		}
	});
});

if ($('#gallery').length) {
	lightGallery(document.getElementById('gallery'), {
		thumbnail: true,
		zoom: true,
		autoplay: false,
		scale: 2,
	});
}




