/* Kegan Witzki: small additions on top of the Nils template scripts */
(function ($) {
    'use strict';

    // Keep the burger's ARIA state in sync with the template's menu
    var $toggle = $('.nilsbrown-js-nav-toggle');
    var syncMenu = function () {
        var open = $('body').hasClass('menu-open');
        $toggle.attr({ 'aria-expanded': String(open), 'aria-label': open ? 'Close menu' : 'Open menu' });
    };
    $toggle.on('click', function () { setTimeout(syncMenu, 50); });
    $('#nilsbrown-navbar a').on('click', function () { setTimeout(syncMenu, 400); });
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && $('body').hasClass('menu-open')) { $toggle.trigger('click'); $toggle.focus(); }
    });

    // Header fixes for the template:
    // 1. jumping straight to the top left the header hidden ("sleep")
    // 2. when the header turns fixed it leaves the page flow and the content
    //    jumps up, so we hold its space open
    var $hdr = $('.nilsbrown-header');
    var $main = $('main');
    var hdrSpace = $hdr.hasClass('scrolled') ? 0 : $hdr.outerHeight(true);
    var fixHeader = function () {
        if ($(window).scrollTop() < 150) { $hdr.removeClass('sleep'); }
        if (!hdrSpace && !$hdr.hasClass('scrolled')) { hdrSpace = $hdr.outerHeight(true); }
        $main.css('padding-top', $hdr.hasClass('scrolled') ? hdrSpace : 0);
    };
    $(window).on('scroll', fixHeader);
    fixHeader();

    // In-page links: one smooth scroll that stops below the fixed header
    // (replaces the template's two competing scroll handlers)
    var goTo = function (hash) {
        var $t = $(hash);
        if (!$t.length) { return; }
        var top = hash === '#home' ? 0 : $t.offset().top - 70;
        $('html, body').stop().animate({ scrollTop: Math.max(0, top) }, 700, 'easeInOutExpo');
        if (history.replaceState) { history.replaceState(null, '', hash); }
    };
    $('a[href^="#"]').not('[href="#"]').not('.nilsbrown-js-nav-toggle').off('click').on('click', function (e) {
        e.preventDefault();
        var hash = this.hash;
        if ($('body').hasClass('menu-open')) { $toggle.trigger('click'); }
        goTo(hash);
    });

    // Service cards pre-select the booking type
    var $type = $('#f-type');
    $('.services .item a[data-type]').on('click', function () {
        $type.val($(this).data('type'));
    });

    // Floating "Book" button: show after the hero, hide near the form
    var $fab = $('.kw-fab');
    var $contact = $('#contact');
    if ($fab.length && $contact.length) {
        var onScroll = function () {
            var y = window.scrollY;
            var nearForm = $contact[0].getBoundingClientRect().top < window.innerHeight;
            $fab.toggleClass('show', y > window.innerHeight * 0.8 && !nearForm);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Booking form opens a pre-filled email
    var form = document.getElementById('booking-form');
    if (form) {
        var status = form.querySelector('.kw-form-status');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var fields = Array.prototype.slice.call(form.querySelectorAll('[required]'));
            fields.forEach(function (el) { el.removeAttribute('aria-invalid'); });
            var bad = fields.filter(function (el) {
                return !el.value.trim() || (el.type === 'email' && !el.checkValidity());
            })[0];
            if (bad) {
                bad.setAttribute('aria-invalid', 'true');
                status.textContent = 'Please fill in: ' + bad.labels[0].textContent.replace(' *', '');
                bad.focus();
                return;
            }
            var d = {};
            new FormData(form).forEach(function (v, k) { d[k] = v; });
            var subject = 'Booking inquiry: ' + d.type + (d.date ? ' on ' + d.date : '');
            var body = [
                'Name: ' + d.name, 'Email: ' + d.email, 'Booking: ' + d.type,
                'Date: ' + (d.date || 'TBD'), 'Venue / city: ' + (d.venue || 'TBD'), '', d.message
            ].join('\n');
            try {
                window.location.href = 'mailto:kegan.witzki@gmail.com?subject=' +
                    encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
            } catch (err) { /* some in-app browsers block mailto */ }
            status.textContent = "Your email app should open with this filled in. If it doesn't, email kegan.witzki@gmail.com directly.";
        });
    }

    var year = document.getElementById('year');
    if (year) { year.textContent = new Date().getFullYear(); }
})(jQuery);

/* EPK: copy a bio to the clipboard */
document.querySelectorAll('.kw-copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
        var el = document.getElementById(btn.getAttribute('data-copy'));
        if (!el) { return; }
        var text = Array.prototype.map.call(el.matches('p') ? [el] : el.querySelectorAll('p'), function (p) {
            return p.textContent.replace(/\s+/g, ' ').trim();
        }).join('\n\n');
        var done = function () {
            btn.textContent = 'Copied'; btn.classList.add('done');
            setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 2000);
        };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(done, function () { fallback(); });
        } else { fallback(); }
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); done(); } catch (e) { /* user can select manually */ }
            document.body.removeChild(ta);
        }
    });
});

/* "Hire Me" cards: stacked list on phones, carousel on bigger screens */
(function ($) {
    var $svc = $('.services .owl-carousel');
    if (!$svc.length) { return; }
    var opts = { loop: true, margin: 10, dots: false, nav: false, responsive: { 0: { items: 1 }, 600: { items: 2 }, 1000: { items: 3 } } };
    var mq = window.matchMedia('(max-width: 991px)');
    var apply = function () {
        if (mq.matches) {
            if ($svc.hasClass('owl-loaded')) { $svc.trigger('destroy.owl.carousel'); }
            $svc.removeClass('owl-carousel owl-theme').addClass('kw-stack');
        } else if ($svc.hasClass('kw-stack')) {
            $svc.removeClass('kw-stack').addClass('owl-carousel owl-theme').owlCarousel(opts);
        }
    };
    apply();
    if (mq.addEventListener) { mq.addEventListener('change', apply); } else { mq.addListener(apply); }
})(jQuery);
