/* ============================================
   Temporary notice (year-end closure)
   Shows a dialog on the first page of each visit while the notice is active.
   To reuse: change START, END and the texts below.
   ============================================ */
(function () {
  'use strict';

  // Active period, Japan time. END is the first moment the notice is no longer shown.
  var START = Date.parse('2026-12-22T00:00:00+09:00');
  var END = Date.parse('2027-01-04T00:00:00+09:00');
  var KEY = 'hsa-notice-2026-yearend';

  var now = Date.now();
  if (now < START || now >= END) return;

  try {
    if (sessionStorage.getItem(KEY)) return;
  } catch (e) { /* storage unavailable: show the notice */ }

  var css =
    '.hsa-notice{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.55);}' +
    '.hsa-notice__box{background:#fff;color:#000;max-width:520px;width:100%;padding:44px 40px 36px;border:1px solid #000;max-height:calc(100vh - 48px);overflow:auto;outline:none;}' +
    '.hsa-notice__k{font-family:var(--font-en,Inter,sans-serif);font-size:11px;letter-spacing:.22em;text-transform:uppercase;margin:0 0 14px;}' +
    '.hsa-notice__h{font-family:var(--font-serif-jp,"Noto Serif JP",serif);font-size:24px;font-weight:500;line-height:1.5;margin:0 0 22px;}' +
    '.hsa-notice__d{font-family:var(--font-serif-jp,"Noto Serif JP",serif);font-size:18px;line-height:1.8;margin:0 0 6px;}' +
    '.hsa-notice__p{font-size:14px;line-height:1.9;color:#444;margin:18px 0 0;}' +
    '.hsa-notice__btn{display:block;width:100%;margin-top:28px;padding:15px 16px;background:#000;color:#fff;border:1px solid #000;font-size:14px;letter-spacing:.12em;cursor:pointer;font-family:inherit;}' +
    '.hsa-notice__btn:hover{background:#fff;color:#000;}' +
    '@media (max-width:560px){.hsa-notice__box{padding:34px 24px 28px;}.hsa-notice__h{font-size:21px;}.hsa-notice__d{font-size:16px;}}';

  var html =
    '<div class="hsa-notice__box" role="dialog" aria-modal="true" aria-labelledby="hsaNoticeTitle" tabindex="-1">' +
      '<p class="hsa-notice__k">Notice</p>' +
      '<div data-lang-ja>' +
        '<h2 class="hsa-notice__h" id="hsaNoticeTitle">年末年始休業のお知らせ</h2>' +
        '<p class="hsa-notice__d">12月27日（日）〜 1月3日（日）は休業いたします。</p>' +
        '<p class="hsa-notice__d">1月4日（月）9:00 から通常どおり営業します。</p>' +
        '<p class="hsa-notice__p">休業中にいただいた LINE・フォームのお問い合わせは、1月4日以降、順にご返信します。休業中はお電話がつながりません。</p>' +
      '</div>' +
      '<div data-lang-en>' +
        '<h2 class="hsa-notice__h">Year-end closure</h2>' +
        '<p class="hsa-notice__d">We are closed from Sunday, December 27 to Sunday, January 3.</p>' +
        '<p class="hsa-notice__d">We reopen on Monday, January 4 at 9:00.</p>' +
        '<p class="hsa-notice__p">Messages sent by LINE or the contact form during the closure will be answered in order from January 4. Phone calls are not answered while we are closed.</p>' +
      '</div>' +
      '<button type="button" class="hsa-notice__btn"><span data-lang-ja>閉じる</span><span data-lang-en>Close</span></button>' +
    '</div>';

  function show() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'hsa-notice';
    wrap.innerHTML = html;
    document.body.appendChild(wrap);

    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function close() {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    wrap.querySelector('.hsa-notice__btn').addEventListener('click', close);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey);
    try { wrap.querySelector('.hsa-notice__box').focus({ preventScroll: true }); } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', show);
  } else {
    show();
  }
})();
