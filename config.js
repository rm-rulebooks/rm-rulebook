/* データの保存先(Cloudflare Worker)のURL。
   ・GitHub Pages(〜.github.io)で開いたとき: 下の Worker とつなぐ
   ・Worker のURLで開いたとき: 同じ場所なので空のまま
   ・それ以外(ファイルを直接開いたときなど): 空のまま=試作モード
   独自ドメインを使うときは、PAGES にそのドメインを足す。 */
(function(){"use strict";
var WORKER="https://rm-rulebook.rm-rules-staff.workers.dev",PAGES=[];
var h=location.hostname;
window.RM_API=/\.github\.io$/.test(h)||PAGES.indexOf(h)>-1?WORKER:"";
})();
