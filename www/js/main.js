$(function() {

    // styling
    $('#bg').css({
        height: $(window).height(),
        width: $(window).width()
    });

    $('#text').css({
        maxHeight: $(window).height() - 424
    });
    
    $(window).change(function() {
        $(".forward span").css("marginTop", Math.round(window.innerHeight/2)-48);
        $('#bg').css({
          height: $(window).height(),
          width: $(window).width()
        });
	$('#text').css({
	    maxHeight: $(window).height() - 424
	});
    }).trigger('change');

    $("#pause").on('click', function() {
	if (!$('#controls').hasClass('disabled')) pauseParable();
    });

    $("#play").on('click', function() {
	if (!$('#controls').hasClass('disabled')) unpauseParable();
    });

    $("#next").on('click', function() {
	playParable();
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
    
    function playParable() {
	if (bgTimeout) clearTimeout(bgTimeout);
	if (audioTimeout) clearTimeout(audioTimeout);
        if (howler) howler.unload();

        $.getJSON('api.php?last=' + currentParable.parable.id, function(response) {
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
                            playParable();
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

    playParable();

    // function play_parable(parable)
    // {
    //     var sound = new Howl({
    //         src:      ['/mp3/' + parable.mp3_file],
    //         autoplay: true,
    //         loop:     false,
    //         volume:   0.5,
    //         onend: function() {
    //             sound.unload();
    //             $.getJSON('/api.php?last=' + parable.id, function(response) {
                    
    //                 // preload the next image
    //                 $('<img/>')[0].src = '/img/' + response.background.image;

    //                 // after a few seconds, replace the background
    //                 setTimeout(function(){
    //                     // replace the background
    //                     $('#mask').css({height: $(window).height(), width: $(window).width()})
    //                     .fadeIn('slow', function(){
    //                         $('#bg').css('background-image', 'url(/img/' + response.background.image + ')');
    //                         $('#mask').fadeOut('slow');
    //                     });
    //                 }, 2000);
                    
    //                 // start the next audio clip
    //                 setTimeout(function() {
    //                     play_parable(response.parable);
    //                 }, 3000);
                    
    //             });
    //         }
    //     });
    // }
    
    // $.getJSON('api.php', function(response) {
    //     if (response.status == 'success') {
    //         play_parable(response.parable);
    //     }
    //     else {
    //         $('body').append('Something went wrong.  Refresh and try again.');
    //     }
    // });



});
