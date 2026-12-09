/* GardaPly — static-site interactions (HTML, CSS, JavaScript only). */
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const copyrightYear = document.getElementById('copyright-year');
  if (copyrightYear) copyrightYear.textContent = String(new Date().getFullYear());

  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileOverlay = document.querySelector('.mobile-overlay');

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 35);
    if (header) document.documentElement.style.setProperty('--mobile-menu-top', `${Math.max(0, header.getBoundingClientRect().bottom)}px`);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!menuButton || !mobileNav) return;
    onScroll();
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.classList.toggle('open', open);
    mobileOverlay?.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) mobileNav.querySelector('a')?.focus();
    else menuButton.focus();
  }

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  mobileOverlay?.addEventListener('click', () => setMenu(false));
  mobileNav?.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileNav?.classList.contains('open')) setMenu(false);
  });
  window.addEventListener('resize', () => {
    onScroll();
    if (window.innerWidth > 880 && mobileNav?.classList.contains('open')) setMenu(false);
  });

  // The desktop product menu follows the four catalog categories.
  const productMenu = document.querySelector('.dropdown-parent');
  const productMenuButton = productMenu?.querySelector('.dropdown-trigger');
  function setProductMenu(open) {
    productMenu?.classList.toggle('is-open', open);
    productMenuButton?.setAttribute('aria-expanded', String(open));
  }
  productMenuButton?.addEventListener('click', () => {
    setProductMenu(productMenuButton.getAttribute('aria-expanded') !== 'true');
  });
  productMenu?.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') setProductMenu(true);
  });
  productMenu?.addEventListener('pointerleave', () => {
    if (!productMenu.contains(document.activeElement)) setProductMenu(false);
  });
  productMenu?.addEventListener('focusout', () => {
    window.setTimeout(() => {
      if (!productMenu.contains(document.activeElement)) setProductMenu(false);
    }, 0);
  });
  document.addEventListener('click', event => {
    if (productMenu && !productMenu.contains(event.target)) setProductMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && productMenu?.classList.contains('is-open')) {
      setProductMenu(false);
      productMenuButton?.focus();
    }
  });

  // Catalog search and category filtering.
  const productGrid = document.querySelector('[data-catalog]');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const catalogSearch = document.querySelector('[data-catalog-search]');

  if (productGrid) {
    const cards = Array.from(productGrid.querySelectorAll('[data-product]'));
    const count = document.querySelector('[data-catalog-count]');
    const empty = document.querySelector('[data-search-empty]');
    let active = 'all';

    function applyFilters() {
      const query = (catalogSearch?.value || '').toLowerCase().trim();
      let visible = 0;
      cards.forEach(card => {
        const categories = (card.dataset.category || '').split(' ');
        const searchableText = (card.dataset.search || card.textContent || '').toLowerCase();
        const showCategory = active === 'all' || categories.includes(active);
        const showSearch = !query || searchableText.includes(query);
        const show = showCategory && showSearch;
        card.dataset.hidden = String(!show);
        if (show) visible++;
      });
      if (count) count.textContent = `${visible} product${visible !== 1 ? 's' : ''} found`;
      empty?.classList.toggle('visible', visible === 0);
    }

    filterButtons.forEach(button => button.addEventListener('click', () => {
      active = button.dataset.filter;
      filterButtons.forEach(other => {
        other.setAttribute('aria-pressed', String(other === button));
      });
      applyFilters();
    }));
    catalogSearch?.addEventListener('input', applyFilters);

    const category = new URLSearchParams(window.location.search).get('category');
    const selected = filterButtons.find(button => button.dataset.filter === category);
    if (selected) selected.click();
    else applyFilters();
  }

  // Product page links pre-fill the contact form's "Product of interest".
  const preselected = new URLSearchParams(window.location.search).get('product');
  const productSelect = document.querySelector('select[name="interest"]');
  if (productSelect && preselected) {
    const option = Array.from(productSelect.options).find(item => item.value === preselected);
    if (option) productSelect.value = option.value;
  }

  // Static hosting cannot send mail itself. Prepare a mailto draft in the
  // visitor's own email client instead of pretending an email was delivered.
  // No inquiry data is posted to a website server or third-party form service.
  document.querySelectorAll('.contact-form').forEach(form => {
    const status = form.querySelector('.form-message');
    const recipient = 'sales@gardaply.com';

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const field = name => String(form.elements.namedItem(name)?.value || '').trim();
      const interestSelect = form.elements.namedItem('interest');
      const product = interestSelect?.value
        ? interestSelect.selectedOptions[0].textContent.trim()
        : 'Not specified';
      const fullName = [field('first_name'), field('last_name')].filter(Boolean).join(' ');
      const subject = `GardaPly — Wood sourcing inquiry${product !== 'Not specified' ? ` — ${product}` : ''}`;
      const body = [
        'Hello GardaPly team,',
        '',
        'I would like to request more information about your wood products.',
        '',
        `Name: ${fullName}`,
        `Business email: ${field('email')}`,
        `Company: ${field('company') || 'Not specified'}`,
        `Product: ${product}`,
        '',
        'Requirements:',
        field('message'),
        '',
        'Kind regards,',
        fullName
      ].join('\n');

      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.replaceChildren();
        status.append('An email draft will open in your email application. Please press Send there to complete your inquiry. ');
        const fallback = document.createElement('a');
        fallback.href = mailto;
        fallback.textContent = 'Open the prepared email again';
        status.append(fallback);
      }

      // A mailto URL can be too long in some email clients. Offer a copyable
      // alternative for unusually detailed messages rather than truncating text.
      if (mailto.length > 1900) {
        if (status) {
          status.replaceChildren();
          status.append('Your request is too long for some email applications. Copy it, then email sales@gardaply.com. ');
          const copy = document.createElement('button');
          copy.type = 'button';
          copy.className = 'copy-inquiry';
          copy.textContent = 'Copy inquiry text';
          copy.addEventListener('click', async () => {
            try {
              await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
              copy.textContent = 'Copied';
            } catch (_) {
              const helper = document.createElement('textarea');
              helper.value = `Subject: ${subject}\n\n${body}`;
              helper.setAttribute('readonly', '');
              helper.style.position = 'absolute';
              helper.style.left = '-9999px';
              document.body.append(helper);
              helper.select();
              try { document.execCommand('copy'); copy.textContent = 'Copied'; }
              catch { copy.textContent = 'Copy unavailable — email us directly'; }
              helper.remove();
            }
          });
          status.append(copy);
        }
        return;
      }
      window.location.href = mailto;
    });
  });

  document.querySelector('.back-to-top')?.addEventListener('click', () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  });
})();
