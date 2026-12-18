/**
 * ViewModel: home page (Work / About / Resume).
 * Holds UI state as observables and exposes view-ready data + commands.
 * Knows nothing about the DOM.
 */
(function (App) {
  const { observable } = App.core;
  const PAGES = ['work', 'about', 'resume'];
  // In-page anchors that live on a page (e.g. links back from a case study).
  const ANCHORS = { 'selected-work': 'work', top: 'work' };

  function HomeViewModel(models, services) {
    this.profile = models.profile;
    this.activePage = observable(null);
    this.pdfBusy = observable(false);
    this.pendingAnchor = null;
    this.featuredCases = models.caseStudies
      .filter((c) => c.featured)
      .map((c, i) => Object.assign({}, c, { number: String(i + 1).padStart(2, '0') }));
    this._resumePdf = services.resumePdf;
  }

  /** Resolve a URL hash (or nothing) to a page and optional anchor. */
  HomeViewModel.prototype.start = function (hash) {
    if (ANCHORS[hash]) { this.pendingAnchor = hash === 'top' ? null : hash; this._show(ANCHORS[hash]); return; }
    this._show(PAGES.indexOf(hash) > -1 ? hash : 'work');
  };

  HomeViewModel.prototype.navigate = function (page) {
    if (PAGES.indexOf(page) === -1) return;
    this._show(page);
  };

  HomeViewModel.prototype._show = function (page) {
    // Always notify so the view replays page-entry animations, even for the same page.
    if (this.activePage.get() === page) this.activePage.set(null);
    this.activePage.set(page);
  };

  HomeViewModel.prototype.downloadResume = function (cardElement) {
    if (this.pdfBusy.get() || !window.html2canvas || !window.jspdf) return;
    this.pdfBusy.set(true);
    this._resumePdf.generate(cardElement).finally(() => this.pdfBusy.set(false));
  };

  App.viewmodels.HomeViewModel = HomeViewModel;
})(window.App);
