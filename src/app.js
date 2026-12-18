/** Bootstrap: wire Models → ViewModel → View. */
(function (App) {
  const vm = new App.viewmodels.HomeViewModel(App.models, App.services);
  new App.views.HomeView(vm).mount();
})(window.App);
