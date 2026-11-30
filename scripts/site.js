/* Nandini Health Care - lightweight vanilla JS (replaces the broken React hydration bundle) */
(function () {
  'use strict';
  var WA_NUMBER = '919148003501';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    /* ---------- Mobile menu ---------- */
    var toggle = document.querySelector('.menu-toggle');
    var header = document.querySelector('header');
    var desktopNav = header && header.querySelector('nav');
    if (toggle && header && desktopNav) {
      var menu = null;
      var setOpen = function (open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        if (open) {
          menu = document.createElement('div');
          menu.className = 'mobile-menu';
          desktopNav.querySelectorAll('a').forEach(function (a) {
            menu.appendChild(a.cloneNode(true));
          });
          var book = header.querySelector('.header-book');
          if (book) menu.appendChild(book.cloneNode(true));
          header.appendChild(menu);
        } else if (menu) {
          menu.remove();
          menu = null;
        }
      };
      toggle.addEventListener('click', function () {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
      });
      document.addEventListener('click', function (e) {
        if (menu && !header.contains(e.target)) setOpen(false);
      });
    }

    /* ---------- Contact form -> WhatsApp ---------- */
    var form = document.querySelector('form');
    if (form && form.querySelector('[name="phone"]')) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = function (n) {
          var el = form.querySelector('[name="' + n + '"]');
          return el ? el.value.trim() : '';
        };
        var lines = [
          'Hello Nandini Health Care Services, I would like to enquire about a service.',
          '',
          'Name: ' + v('name'),
          'Phone: ' + v('phone')
        ];
        if (v('email')) lines.push('Email: ' + v('email'));
        lines.push('Service: ' + v('service'), 'Details: ' + v('message'));
        window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      });
    }
  });
})();
