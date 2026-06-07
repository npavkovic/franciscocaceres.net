$(document).ready(function() {
    $.getJSON('data/gallery.json', function(data) {
        var items = '';
        data.feed.entry.forEach(function(entry) {
            var src = entry.content.src;
            var title = entry.title['$t'];
            items += '<li><a href="' + src + '" class="lightbox">' +
                     '<img src="' + src + '" class="photo" alt="' + title + '"/></a></li>';
        });
        $('#container').html('<ol>' + items + '</ol>');
        $('a.lightbox').attr('rel', 'lightbox[gallery]');
        $('a.lightbox').lightbox();
    });
});
