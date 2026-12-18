/* ViewModel: page configuration for the unlisted-securities-trading-panel case study. Shared behaviour lives in src/core/page-effects.js. */
(function (App) {
  App.pageEffects.init({
    marquee: ['Orders', 'Approvals', 'Payments', 'Settlement', 'Audit-ready'],
  });
})(window.App);
