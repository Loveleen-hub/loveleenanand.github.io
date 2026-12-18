/**
 * Minimal observable used for ViewModel → View data binding.
 *   const page = App.core.observable('work');
 *   page.subscribe(v => ...); page.set('about'); page.get();
 */
(function (App) {
  App.core.observable = function (initial) {
    let value = initial;
    const subs = new Set();
    return {
      get: () => value,
      set(next) {
        if (next === value) return;
        const prev = value;
        value = next;
        subs.forEach((fn) => fn(value, prev));
      },
      subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
    };
  };
})(window.App);
