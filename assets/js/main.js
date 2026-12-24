
$(document).ready(function() {
    general_utils();
})


function general_utils() {
    // smooth scrolling for nav links
    $('.head-menu-wrap a').smoothScroll();
    $('.extra-link a').smoothScroll();
    $('.profile-pic-link').smoothScroll();

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('.publication-figure video')[0].pause();
    }

    $('.skillbar').each(function(){
		$(this).find('.skillbar-bar').animate({
			width: $(this).attr('data-percent')
		}, 1000);
	});
}
