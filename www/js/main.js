$(function() {

    $.getJSON("/api.php?all=true", function(response) {
        if (response.status == 'success') {
            var html = "<ul>";
            $.each(response.parables, function(index, parable) {
                html += "<li><a href='#' class='goTo' data-id='" + parable.id + "'>" + parable.name + "</a></li>";
            });
            html += "</ul>";
            $(".right").append(html);
        }
    });

    // styles
    $(window).on('resize', function() {
        $('#bg').css({
          height: $(window).height(),
          width: $(window).width()
        });
        $('#text').css({
            maxHeight: $(window).height() - $("#title").outerHeight() - 64 - 204 - 84
        });
    }).trigger('resize');

    // events
    $("#pause").on('click', function() {
        if (!$('#controls').hasClass('disabled')) pauseParable();
    });

    $("#play").on('click', function() {
        if (!$('#controls').hasClass('disabled')) unpauseParable();
    });

    $("#next").on('click', nextParable);

    $("#list").on('click', showList);

    $("#close").on('click', hideList);

    $(".right").on('click', 'a.goTo', function() {
        console.log('clicked');
        goToParable($(this).attr("data-id"));
    });

    // parable playback
    var currentParable = {
        parable : {
            id : ''
        }
    };

    var howler = null;
    var bgTimeout = null;
    var audioTimeout = null;

    function showList() {
        $(".left").css("width", "80%");
        $(".right").css("width", "20%").show();
    };

    function hideList() {
        $(".left").css("width", "100%");
        $(".right").css("width", "0%").hide();
    }

    function pauseParable() {
        $("#pause").hide();
        $("#play").show();
        howler.pause();
    }

    function unpauseParable() {
        $("#pause").show();
        $("#play").hide();
        howler.play();
    }
    
    function goToParable(id) {
        $("a.goTo").removeClass("current");
        $("a.goTo[data-id='" + id + "']").addClass("current");
        if (bgTimeout) clearTimeout(bgTimeout);
        if (audioTimeout) clearTimeout(audioTimeout);
        if (howler) howler.unload();

        $.getJSON('api.php?id=' + id, function(response) {
            if (response.status == 'success') {

                currentParable = response;

                text = response.parable.body.replace("\n",'<br><br>');

                // preload the next image
                $('<img/>')[0].src = '/img/' + response.background.image;
                
                // after a few seconds, replace the background
                bgTimeout = setTimeout(function(){
                    // replace the background
                    $('#mask').css({height: $(window).height(), width: $(window).width()})
                    .fadeIn('slow', function(){
                        $('#bg').css('background-image', 'url(/img/' + response.background.image + ')');
                        $('#title').html(response.parable.name);
                        $('#text').html(text);
                        $('#mask').fadeOut('slow');
                    });
                }, 500);

                // start the next audio clip
                audioTimeout = setTimeout(function() {
                    howler = new Howl({
                        src:      ['/mp3/' + response.parable.mp3_file],
                        autoplay: true,
                        loop:     false,
                        volume:   0.5,
                        onend: function() {
                            nextParable();
                            $("#controls").addClass("disabled");
                        }
                    });
                    $("#controls").removeClass("disabled");
                }, 3000);
            }
            else {
                $('body').append('Something went wrong.  Refresh and try again.');
            }
        });
    
    }

    function nextParable() {
        $("a.goTo").removeClass("current");
        if (bgTimeout) clearTimeout(bgTimeout);
        if (audioTimeout) clearTimeout(audioTimeout);
        if (howler) howler.unload();

        $.getJSON('api.php?last=' + currentParable.parable.id, function(response) {
            if (response.status == 'success') {

                currentParable = response;

                $("a.goTo[data-id='" + currentParable.parable.id + "']").addClass("current");

                text = response.parable.body.replace("\n",'<br><br>');

                // preload the next image
                $('<img/>')[0].src = '/img/' + response.background.image;
                
                // after a few seconds, replace the background
                bgTimeout = setTimeout(function(){
                    // replace the background
                    $('#mask').css({height: $(window).height(), width: $(window).width()})
                    .fadeIn('slow', function(){
                        $('#bg').css('background-image', 'url(/img/' + response.background.image + ')');
                        $('#title').html(response.parable.name);
                        $('#text').html(text);
                        $('#mask').fadeOut('slow');
                    });
                }, 500);

                // start the next audio clip
                audioTimeout = setTimeout(function() {
                    howler = new Howl({
                        src:      ['/mp3/' + response.parable.mp3_file],
                        autoplay: true,
                        loop:     false,
                        volume:   0.5,
                        onend: function() {
                            nextParable();
                            $("#controls").addClass("disabled");
                        }
                    });
                    $("#controls").removeClass("disabled");
                }, 3000);
            }
            else {
                $('body').append('Something went wrong.  Refresh and try again.');
            }
        });
    
    }

    function nextBackground() {

    }

    nextParable();

});
