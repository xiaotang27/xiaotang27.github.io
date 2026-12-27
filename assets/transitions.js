/* 站内页面切换：
   点击同源页面链接时，先让当前页柔和沉入背景，再导航到新页。
   新页的标题、正文等由各自的入场动画接管；浏览器的前进/后退缓存恢复时清理遮罩状态。
   外部链接、新标签页、下载、页内锚点及“减少动态效果”偏好均不拦截。 */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var leaving = false;

  function resetState() {
    leaving = false;
    root.classList.remove('is-leaving');
    root.removeAttribute('aria-busy');
  }

  function isDocumentPage(url) {
    return /\.html?$/i.test(url.pathname) || /\/$/.test(url.pathname);
  }

  function leaveTo(url) {
    if (leaving) return;
    leaving = true;
    root.classList.add('is-leaving');
    root.setAttribute('aria-busy', 'true');
    window.setTimeout(function () {
      window.location.href = url.href;
    }, 240);
  }

  /* 供脚本触发的站内跳转复用（例如页眉搜索回车）。 */
  window.x27Navigate = function (href) {
    var url;
    try { url = new URL(href, window.location.href); } catch (e) { window.location.href = href; return; }
    if (url.origin !== window.location.origin || (reduce && reduce.matches)) {
      window.location.href = url.href;
      return;
    }
    leaveTo(url);
  };

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!link) return;
    if (link.hasAttribute('download')) return;
    if (link.target && link.target !== '_self') return;

    var raw = link.getAttribute('href');
    if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(raw)) return;

    var url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    if (url.origin !== window.location.origin || !isDocumentPage(url)) return;

    /* 当前页面内的锚点跳转仍交给浏览器。 */
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
    /* 完全相同的地址不做淡出，保持原生行为。 */
    if (url.href === window.location.href) return;
    /* 用户要求减少动态效果时直接切页。 */
    if (reduce && reduce.matches) return;

    event.preventDefault();
    leaveTo(url);
  }, false);

  /* 从 bfcache 返回时，旧页可能保留了 is-leaving，需要恢复可交互状态。 */
  window.addEventListener('pageshow', resetState);
})();
