/*
 * Qiita → note風UI ローダー
 * ブックマークレットから読み込まれ、note.css を適用／解除（トグル）します。
 * <script data-base="https://cdn.jsdelivr.net/gh/USER/REPO@main/"> から呼ばれる想定。
 */
(function () {
  'use strict';

  var STYLE_ID = 'qn-style';
  var ROOT_CLASS = 'qn-on';
  var html = document.documentElement;

  // ベースURLの決定（ブックマークレットが data-base で渡す）
  var cs = document.currentScript;
  var base = (cs && cs.dataset && cs.dataset.base) || window.__QN_BASE__;
  if (!base) {
    alert('note-ui: base URL が見つかりません');
    return;
  }
  if (base.slice(-1) !== '/') base += '/';

  // ---- 解除（2回目の起動） ----
  var existing = document.getElementById(STYLE_ID);
  if (existing) {
    existing.remove();
    html.classList.remove(ROOT_CLASS);
    return;
  }

  // ---- 適用 ----
  var cssUrl = base + 'note.css';

  function applyViaLink() {
    var link = document.createElement('link');
    link.id = STYLE_ID;
    link.rel = 'stylesheet';
    link.href = cssUrl;
    link.onload = function () { html.classList.add(ROOT_CLASS); };
    // <link> がCSP等で拒否された場合は fetch + <style> にフォールバック
    link.onerror = function () {
      link.remove();
      applyViaFetch();
    };
    document.head.appendChild(link);
  }

  function applyViaFetch() {
    fetch(cssUrl)
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then(function (css) {
        var st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = css;
        document.head.appendChild(st);
        html.classList.add(ROOT_CLASS);
      })
      .catch(function (e) {
        alert('note-ui: CSSの読み込みに失敗しました（' + e + '）\n' +
          'サイトのCSPでブロックされている可能性があります。README の代替手段を参照してください。');
      });
  }

  applyViaLink();
})();
