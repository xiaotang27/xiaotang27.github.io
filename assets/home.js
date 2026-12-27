/* 首页：首屏保持纯净；当主页2真正进入视野后，再让固定页眉浮现并吸顶。
   若浏览器恢复了滚动位置或通过锚点直接进入主页2，初始化时也会立即同步状态。 */
(function () {
  var body = document.body;
  var homeBody = document.querySelector('.home-body');
  if (!homeBody) return;

  var ticking = false;
  var revealed = false;

  function shouldReveal() {
    var rect = homeBody.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return rect.top < vh * 0.42 && rect.bottom > 0;
  }

  function sync() {
    var next = shouldReveal();
    ticking = false;
    if (next === revealed) return;
    revealed = next;
    body.classList.toggle('is-past-intro', next);
  }

  function requestSync() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(sync);
  }

  window.addEventListener('scroll', requestSync, { passive: true });
  window.addEventListener('resize', requestSync);
  window.addEventListener('pageshow', requestSync);
  sync();
})();
