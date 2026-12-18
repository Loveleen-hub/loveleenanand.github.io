/**
 * View: home page. Renders templates from the ViewModel, binds DOM events to
 * ViewModel commands, and subscribes to ViewModel state to update the DOM.
 * Shared visual behaviour (reveals, marquee, progress bar) comes from App.pageEffects.
 */
(function (App) {
  const T = App.views.templates;
  const FX = App.pageEffects;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const bind = (name) => $('[data-bind="' + name + '"]');

  function HomeView(vm) { this.vm = vm; }

  HomeView.prototype.mount = function () {
    this.render();
    FX.init({ marquee: this.vm.profile.marquee, lightbox: false });
    this.bindEvents();
    this.bindState();
    this.vm.start(location.hash.replace('#', ''));
  };

  HomeView.prototype.render = function () {
    const vm = this.vm, p = vm.profile;
    bind('email-link').href = 'mailto:' + p.email;
    bind('hero-photo').src = p.photo;
    bind('hero-photo').alt = p.name;
    bind('hero-title').textContent = p.title;
    bind('hero-heading').innerHTML = T.heroHeading(p.hero.headline);
    bind('hero-sub').textContent = p.hero.sub;
    bind('hero-meta').innerHTML = T.meta(p.hero.meta);
    bind('work-period').textContent = 'Selected work · ' + p.workPeriod;
    bind('case-list').innerHTML = vm.featuredCases.map(T.caseCard).join('');

    bind('collage').innerHTML = T.collage(p.about.photos);
    bind('about-body').innerHTML = T.paragraphs(p.about.paragraphs);

    bind('resume').innerHTML = T.resume(p);
    $$('[data-bind="contact"]').forEach((el) => {
      const action = el.dataset.download === 'pdf'
        ? 'data-action="download-resume"'
        : 'data-action="navigate" data-page="resume"';
      el.innerHTML = T.contact(p, action);
    });
  };

  HomeView.prototype.bindEvents = function () {
    const vm = this.vm;
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]');
      if (!el) return;
      switch (el.dataset.action) {
        case 'navigate': e.preventDefault(); vm.navigate(el.dataset.page); break;
        case 'download-resume': vm.downloadResume($('#resumeCard')); break;
      }
    });
    window.addEventListener('hashchange', () => vm.start(location.hash.replace('#', '')));
  };

  HomeView.prototype.bindState = function () {
    const vm = this.vm;
    vm.activePage.subscribe((id) => { if (id) this.showPage(id); });
    vm.pdfBusy.subscribe((busy) => {
      $$('[data-action="download-resume"]').forEach((b) => { b.disabled = busy; b.style.opacity = busy ? '.6' : ''; });
    });
  };

  HomeView.prototype.showPage = function (id) {
    $$('.page').forEach((p) => p.classList.toggle('active', p.id === id));
    $$('.nav-link').forEach((l) => l.classList.toggle('active', l.dataset.page === id));
    const page = document.getElementById(id);
    if (history.replaceState && location.hash !== '#' + id && !(id === 'work' && location.hash === '#selected-work')) {
      history.replaceState(null, '', '#' + id);
    }
    const anchor = this.vm.pendingAnchor && document.getElementById(this.vm.pendingAnchor);
    if (anchor) anchor.scrollIntoView(); else window.scrollTo({ top: 0, behavior: 'instant' });
    this.vm.pendingAnchor = null;
    FX.replay(page);
    if (id === 'work') {
      $$('#heroHeading .word, .hero-intro', page).forEach((s) => { s.style.animation = 'none'; void s.offsetHeight; s.style.animation = ''; });
    }
    if (id === 'about') {
      const c = $('#photoCollage');
      c.classList.remove('go');
      clearTimeout(this._collageTimer);
      this._collageTimer = setTimeout(() => c.classList.add('go'), 350);
    }
  };

  App.views.HomeView = HomeView;
})(window.App);
