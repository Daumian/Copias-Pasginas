/* ROCKSTONE TRAVELS — copia estática */
(function () {
  'use strict';

  var WHATSAPP = '5492615372351';

  /* ---------- Menú mobile ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Slider Montanha / Enoturismo ---------- */
  var slider = document.getElementById('slider');
  var slides = slider ? slider.querySelectorAll('.slide') : [];
  var current = 0;
  function goTo(i) {
    if (!slides.length) return;
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, idx) {
      s.classList.toggle('is-active', idx === current);
      s.setAttribute('aria-hidden', idx === current ? 'false' : 'true');
    });
  }
  if (slider) {
    slider.querySelector('.prev').addEventListener('click', function () { goTo(current - 1); });
    slider.querySelector('.next').addEventListener('click', function () { goTo(current + 1); });
    goTo(0);
  }
  // Los links "Enoturismo" / "Montanha" muestran el slide que corresponde
  document.querySelectorAll('[data-slide]').forEach(function (a) {
    a.addEventListener('click', function () { goTo(parseInt(a.getAttribute('data-slide'), 10)); });
  });
  if (location.hash === '#enoturismo-con-rockstone') goTo(1);

  /* ---------- Galería: duplicamos las fotos para el loop infinito ---------- */
  var track = document.querySelector('.marquee-track');
  if (track) {
    Array.prototype.slice.call(track.children).forEach(function (img) {
      var clone = img.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.alt = '';
      track.appendChild(clone);
    });
  }

  /* ---------- Formulario: se envía por email con Web3Forms ---------- */
  var form = document.getElementById('contactForm');
  var msg = document.getElementById('formMsg');
  if (form) {
    var btn = form.querySelector('button[type="submit"]');
    var btnText = btn.textContent;
    var waLink = '<a href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener">WhatsApp</a>';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var missing = [];
      ['nome', 'email', 'whatsapp'].forEach(function (n) {
        var ok = f[n].value.trim() !== '' && (n !== 'email' || f[n].checkValidity());
        f[n].classList.toggle('invalid', !ok);
        if (!ok) missing.push(f[n]);
      });
      if (missing.length) {
        msg.className = 'form-msg error';
        msg.textContent = 'Por favor, preencha os campos obrigatórios corretamente.';
        missing[0].focus();
        return;
      }

      var data = new FormData(form);
      data.set('replyto', f.email.value.trim());
      btn.disabled = true;
      btn.textContent = 'Enviando...';
      msg.className = 'form-msg';
      msg.textContent = '';

      fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.success) throw new Error(res.message || 'erro');
          msg.className = 'form-msg ok';
          msg.textContent = 'Obrigado! Recebemos sua mensagem e responderemos em breve.';
          form.reset();
        })
        .catch(function () {
          msg.className = 'form-msg error';
          msg.innerHTML = 'Não foi possível enviar. Tente novamente ou fale conosco pelo ' + waLink + '.';
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = btnText;
        });
    });
  }
})();
