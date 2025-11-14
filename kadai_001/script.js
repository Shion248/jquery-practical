$(function(){

    $('.mainpic').slick({
        autoplay: true,
        dots: true,
        infinite: true,
        speed: 2000,
        arrows: false,
        fade: true,
        pauseOnHover: false,
    })

    $(window).on('scroll', function(){
        if($(this).scrollTop() > 100){
            $('#page-top').fadeIn();
        } else{$('#page-top').fadeOut();
        };
    });

    $('a, .item > img').hover(
        function(){$(this).animate({
            opacity: 0.6}, 300)
        },
        function(){$(this).animate({
            opacity: 1.0}, 300)
        });

    $('a[href^="#"]').click(function(){
        const href= $(this).attr("href");
        if(href == "#"){
            var target = $('html');
        } else {
            var target = $(href);
        };
        const position = target.offset().top;
        $('html, body').animate({scrollTop: position}, 500, 'swing');
        return false;
    });

    $(window).on('scroll', function(){
        const scrollAmount = $(window).scrollTop();
        const windowHeight = $(window).height();
        $('section').each(function(){
            const position = $(this).offset().top;
            if(scrollAmount > position - windowHeight + 100){
                $(this).addClass('fade-in');
            }});
        });
    
    $('.works img').click(function(){
        const imgSrc = $(this).attr('src');
        $('#modal img').attr('src', imgSrc);
        $('#modal').fadeIn();
    });

    $('#modal p').click(function(){
        $('#modal').fadeOut();
    });
    


});