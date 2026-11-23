/* =========================================================
   Enclume numérique — interactions
   ========================================================= */
(() => {
  'use strict';

  /* Coordonnées de réception des messages du formulaire. */
  const CONTACT_EMAIL = 'mohhamroun@gmail.com';
  const CONTACT_WHATSAPP = '213560968066';

  document.documentElement.classList.remove('no-js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Textes dynamiques selon la langue de la page (fr / ar / en) ---------- */
  const rawLang = (document.documentElement.lang || 'fr').toLowerCase().slice(0, 2);
  const LANG = ['fr', 'ar', 'en'].includes(rawLang) ? rawLang : 'fr';
  const RTL = document.documentElement.dir === 'rtl';
  const T = {
    fr: {
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      formError: 'Merci de compléter les champs obligatoires (nom, métier / secteur, courriel valide, message).',
      formEmailOk: 'Votre messagerie va s\'ouvrir avec le message pré-rempli. Merci !',
      formWhatsappOk: 'WhatsApp va s\'ouvrir avec votre message prêt à envoyer. Merci !',
      formCopyOk: 'Message copié dans le presse-papiers. Vous pouvez le coller dans votre messagerie.',
      formCopyError: 'Copie automatique impossible ici : utilisez l\'envoi par courriel ou WhatsApp.',
      modes: {
        projet: {
          label: 'Décrivez votre projet *',
          placeholder: 'Quel outil souhaitez-vous créer, quels documents traitez-vous et quelles sont vos contraintes de confidentialité ?',
        },
        amelioration: {
          label: 'Parlez-nous de votre quotidien et de vos documents *',
          placeholder: 'Décrivez vos tâches répétitives, les documents que vous recevez ou saisissez chaque jour, et ce qui vous fait perdre du temps…',
        },
        produit: {
          label: 'Votre besoin concernant cette solution *',
          placeholder: 'Demande de démonstration, installation locale, volume estimé ou intégration dans votre logiciel…',
        },
      },
      msg: {
        prefix: '[Site]',
        colon: ' : ',
        sep: ', ',
        nom: 'Nom',
        organisation: 'Organisation',
        metier: 'Métier / secteur',
        telephone: 'Téléphone / WhatsApp',
        email: 'Courriel',
        demarche: 'Démarche',
        solution: 'Solution',
        priorites: 'Priorités',
        modeLabels: {
          projet: 'Projet sur mesure',
          amelioration: 'Améliorer mon quotidien métier',
          produit: 'Solution existante',
        },
      },
    },
    ar: {
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      formError: 'يرجى ملء الحقول الإجبارية (الاسم، المهنة / القطاع، بريد إلكتروني صحيح، الرسالة).',
      formEmailOk: 'سيُفتح بريدكم الإلكتروني مع الرسالة جاهزة. شكرًا!',
      formWhatsappOk: 'سيُفتح تطبيق واتساب مع رسالتكم جاهزة للإرسال. شكرًا!',
      formCopyOk: 'تم نسخ الرسالة. يمكنكم لصقها في بريدكم الإلكتروني.',
      formCopyError: 'تعذّر النسخ التلقائي هنا: استخدموا الإرسال بالبريد الإلكتروني أو واتساب.',
      modes: {
        projet: {
          label: 'صِفوا مشروعكم *',
          placeholder: 'ما الأداة التي تودّون إنشاءها، وما الوثائق التي تعالجونها، وما قيود السرّية لديكم؟',
        },
        amelioration: {
          label: 'حدّثونا عن عملكم اليومي ووثائقكم *',
          placeholder: 'صِفوا المهام المتكرّرة، الوثائق التي تستقبلونها أو تعيدون إدخالها يوميًا، وما يستهلك وقتكم…',
        },
        produit: {
          label: 'حاجتكم بخصوص هذا الحل *',
          placeholder: 'طلب عرض تجريبي، تثبيت محلي، حجم الاستعمال المتوقع، أو دمجه في برنامجكم…',
        },
      },
      msg: {
        prefix: '[Site AR]',
        colon: ': ',
        sep: '، ',
        nom: 'الاسم',
        organisation: 'المؤسسة',
        metier: 'المهنة / القطاع',
        telephone: 'الهاتف / واتساب',
        email: 'البريد الإلكتروني',
        demarche: 'طبيعة الطلب',
        solution: 'الحل المعني',
        priorites: 'الأولويات',
        modeLabels: {
          projet: 'مشروع حسب الطلب',
          amelioration: 'تحسين عملي اليومي',
          produit: 'أحد منتجاتكم الجاهزة',
        },
      },
    },
    en: {
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      formError: 'Please fill in the required fields (name, industry / role, valid email, message).',
      formEmailOk: 'Your email client will open with the pre-filled message. Thank you!',
      formWhatsappOk: 'WhatsApp will open with your message ready to send. Thank you!',
      formCopyOk: 'Message copied to clipboard. You can paste it into your email or message.',
      formCopyError: 'Automatic copy failed here: please use Email or WhatsApp.',
      modes: {
        projet: {
          label: 'Describe your project *',
          placeholder: 'What tool do you want to build, which documents do you process, and what are your confidentiality requirements?',
        },
        amelioration: {
          label: 'Tell us about your daily work and documents *',
          placeholder: 'Describe repetitive tasks, documents your team receives or re-types each day, and what slows you down…',
        },
        produit: {
          label: 'What you need for this product *',
          placeholder: 'Demo request, on-premise installation, expected volume, or integration into your existing software…',
        },
      },
      msg: {
        prefix: '[Site EN]',
        colon: ': ',
        sep: ', ',
        nom: 'Name',
        organisation: 'Organization',
        metier: 'Industry / role',
        telephone: 'Phone / WhatsApp',
        email: 'Email',
        demarche: 'Request',
        solution: 'Product',
        priorites: 'Priorities',
        modeLabels: {
          projet: 'Custom project',
          amelioration: 'Improve my daily workflow',
          produit: 'Existing product',
        },
      },
    },
  }[LANG];

  /* ---------- Année du pied de page ---------- */
  const annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();

  /* ---------- En-tête : ombre au défilement ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav-principale');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? T.menuClose : T.menuOpen);
    nav.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Apparition au défilement ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Lien de navigation actif ---------- */
  const links = [...nav.querySelectorAll('a[href^="#"]:not(.btn)')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Étincelles de forge (hero) ---------- */
  const canvas = document.querySelector('.sparks');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    let w = 0, h = 0, dpr = 1, sparks = [], running = true, rafId = null;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => ({
      // Les étincelles jaillissent sous l'aperçu : à droite en français, à gauche en arabe.
      x: w * ((RTL ? 0.10 : 0.55) + Math.random() * 0.35),
      y: h + 10,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -(1.2 + Math.random() * 2.6),
      life: 0,
      max: 120 + Math.random() * 160,
      r: 0.6 + Math.random() * 1.8,
      hue: 18 + Math.random() * 22,
    });

    const tick = () => {
      if (!running) { rafId = null; return; }
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      const target = w < 700 ? 35 : 70;
      if (sparks.length < target && Math.random() < 0.6) sparks.push(spawn());

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++;
        s.vx += (Math.random() - 0.5) * 0.08;
        s.vy *= 0.995;
        s.x += s.vx;
        s.y += s.vy;
        const t = 1 - s.life / s.max;
        if (t <= 0 || s.y < -20) { sparks.splice(i, 1); continue; }
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
        g.addColorStop(0, `hsla(${s.hue}, 100%, 70%, ${0.9 * t})`);
        g.addColorStop(1, `hsla(${s.hue}, 100%, 50%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(tick);
    };

    const start = () => { running = true; if (!rafId) rafId = requestAnimationFrame(tick); };
    const stop = () => { running = false; };

    resize();
    window.addEventListener('resize', resize);
    // N'anime que lorsque le hero est visible et l'onglet actif.
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  }

  /* ---------- Formulaire de contact guidé (courriel, WhatsApp, copie) ---------- */
  document.querySelectorAll('[data-contact-email]').forEach((a) => {
    a.href = 'mailto:' + CONTACT_EMAIL;
    a.textContent = CONTACT_EMAIL;
  });

  const form = document.getElementById('contact-form');
  if (!form) return;

  const fieldProduit = document.getElementById('field-produit');
  const fieldBesoins = document.getElementById('field-besoins');
  const labelMessageText = document.getElementById('label-message-text');
  const messageTextarea = form.elements.message;
  const selectSujet = form.elements.sujet;
  const modeInputs = [...form.querySelectorAll('input[name="demarche"]')];
  const chipInputs = [...form.querySelectorAll('.chip input[type="checkbox"]')];
  const status = form.querySelector('.form-status');
  const btnWhatsapp = document.getElementById('btn-whatsapp');
  const btnCopy = document.getElementById('btn-copy');

  const getCurrentMode = () => {
    const checked = modeInputs.find((r) => r.checked);
    return checked ? checked.value : 'projet';
  };

  const applyMode = (mode, productValue) => {
    const targetMode = T.modes[mode] ? mode : 'projet';
    modeInputs.forEach((radio) => {
      radio.checked = radio.value === targetMode;
      const optionCard = radio.closest('.mode-option');
      if (optionCard) optionCard.classList.toggle('is-active', radio.checked);
    });

    if (fieldProduit) fieldProduit.hidden = targetMode !== 'produit';
    if (fieldBesoins) fieldBesoins.hidden = targetMode === 'produit';

    if (labelMessageText) labelMessageText.textContent = T.modes[targetMode].label;
    if (messageTextarea) messageTextarea.placeholder = T.modes[targetMode].placeholder;

    if (productValue && selectSujet) {
      const opt = [...selectSujet.options].find((o) => o.value === productValue);
      if (opt) selectSujet.value = opt.value;
    }
  };

  modeInputs.forEach((radio) => {
    radio.addEventListener('change', () => applyMode(radio.value));
  });

  chipInputs.forEach((checkbox) => {
    const syncChip = () => {
      const chip = checkbox.closest('.chip');
      if (chip) chip.classList.toggle('is-checked', checkbox.checked);
    };
    checkbox.addEventListener('change', syncChip);
    syncChip();
  });

  /* Liens d'appel à l'action (« data-mode » et « data-sujet ») : pré-configurent le formulaire. */
  document.querySelectorAll('[data-mode], [data-sujet]').forEach((a) => {
    a.addEventListener('click', () => {
      const mode = a.dataset.mode || (a.dataset.sujet ? 'produit' : 'projet');
      applyMode(mode, a.dataset.sujet);
    });
  });

  /* Synchronise l'état initial au chargement. */
  applyMode(getCurrentMode());

  const setStatus = (msg, kind) => {
    if (!status) return;
    status.textContent = msg;
    status.className = 'form-status ' + (kind || '');
  };

  const buildPayload = () => {
    let ok = true;
    form.querySelectorAll('[required]').forEach((field) => {
      if (field.closest('[hidden]')) return;
      const valid = field.checkValidity() && field.value.trim() !== '';
      field.classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      setStatus(T.formError, 'error');
      return null;
    }

    const fd = new FormData(form);
    const mode = getCurrentMode();
    const nom = (fd.get('nom') || '').toString().trim();
    const organisation = (fd.get('organisation') || '').toString().trim();
    const metier = (fd.get('metier') || '').toString().trim();
    const telephone = (fd.get('telephone') || '').toString().trim();
    const email = (fd.get('email') || '').toString().trim();
    const sujet = selectSujet && selectSujet.selectedOptions[0]
      ? selectSujet.selectedOptions[0].textContent.trim()
      : (fd.get('sujet') || '').toString().trim();
    const besoins = chipInputs
      .filter((c) => c.checked)
      .map((c) => {
        const chip = c.closest('.chip');
        const span = chip && chip.querySelector('span');
        return span ? span.textContent.trim() : c.value;
      });
    const message = (fd.get('message') || '').toString().trim();

    const m = T.msg;
    const modeLabel = m.modeLabels[mode];
    const sujetObjet = mode === 'produit' && sujet ? sujet : modeLabel;
    // Le message généré suit la langue de la page visitée avec indication d'origine.
    const subject = `${m.prefix} ${sujetObjet} — ${nom}`;
    const lines = [
      `${m.nom}${m.colon}${nom}`,
      `${m.organisation}${m.colon}${organisation || '—'}`,
      `${m.metier}${m.colon}${metier}`,
      `${m.telephone}${m.colon}${telephone || '—'}`,
      `${m.email}${m.colon}${email}`,
      `${m.demarche}${m.colon}${modeLabel}`,
    ];
    if (mode === 'produit' && sujet) {
      lines.push(`${m.solution}${m.colon}${sujet}`);
    }
    if (mode !== 'produit' && besoins.length > 0) {
      lines.push(`${m.priorites}${m.colon}${besoins.join(m.sep)}`);
    }
    lines.push('', message);

    const body = lines.join('\n');
    const whatsappText = `${subject}\n\n${body}`;
    return { subject, body, whatsappText };
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        /* Bascule vers le fallback textarea ci-dessous. */
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_) {
      copied = false;
    }
    document.body.removeChild(ta);
    return copied;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = buildPayload();
    if (!payload) return;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
    setStatus(T.formEmailOk, 'success');
  });

  if (btnWhatsapp) {
    btnWhatsapp.addEventListener('click', () => {
      const payload = buildPayload();
      if (!payload) return;
      const url = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(payload.whatsappText)}`;
      window.open(url, '_blank', 'noopener');
      setStatus(T.formWhatsappOk, 'success');
    });
  }

  if (btnCopy) {
    btnCopy.addEventListener('click', async () => {
      const payload = buildPayload();
      if (!payload) return;
      const ok = await copyToClipboard(payload.whatsappText);
      setStatus(ok ? T.formCopyOk : T.formCopyError, ok ? 'success' : 'error');
    });
  }

  form.addEventListener('input', (e) => e.target.classList.remove('invalid'));
})();
