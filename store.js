/* RM ルールブック: データの保管と管理者ログイン
   - サーバー(Cloudflare Worker)があれば、データはサーバー(D1)に保存し、ログインもサーバーで確かめる。
   - サーバーが無いとき(ファイルを直接開いたとき・試作)は、このブラウザの localStorage に保存する。
   使う側は RMStore.ready を待ってから load()/view() を呼ぶ。 */
(function(){"use strict";
var KEY="rm_book_v1",SES="rm_book_admin",LANG="rm_book_lang";
var DEMO_PASSWORD="rm-admin-demo"; // 試作(サーバーなし)のときだけ使うパスワード
var LS=(function(){try{var k="__t";localStorage.setItem(k,"1");localStorage.removeItem(k);return localStorage;}catch(e){var m={};return {getItem:function(k){return k in m?m[k]:null;},setItem:function(k,v){m[k]=String(v);},removeItem:function(k){delete m[k];}};}})();
var COLORS={"01":"#f6e7a6","02":"#f7c4b4","03":"#f5a9c8","04":"#d8a8f0","05":"#a9e3d0","06":"#a8c8ff","07":"#eeb5f7","08":"#bfe6a8","09":"#9fe0ea","10":"#b9bcff","11":"#f0d3a8","12":"#d6e2b0"};
var SITE_JA={h1:"はじめての人も、ようこそ。",lead:"住民もジョブもさまざまなサーバーです。RMはロールプレイ(RP)必須ではありません。自分らしく遊ぶために、参加前・犯罪前・就職前に、当てはまるルールを確認してください。",mustText:"シマトリに出る前に: 開催回ごとのルール",mustHref:"#/c/07/sec-07-02",discord:"https://discord.gg/zgRDZXFJr"};
var SITE_EN={h1:"Welcome, newcomers too.",lead:"RM is a server with all kinds of residents and jobs. Roleplay (RP) is not required. Before you join, commit a crime or take a job, check the rules that apply to you.",mustText:"Before a Territory War: rules for each session",mustHref:"#/c/07/sec-07-02"};
/* トップの「ルール一覧」での分け方 */
var CATS={"01":"all","02":"all","05":"all","03":"crime","04":"crime","06":"crime","07":"crime","08":"job","09":"job","10":"job","11":"job","12":"job"};
var KINDS={rule:"ルール変更",clarification:"文章・案内",site:"サイト改善"};
var KINDS_EN={rule:"Rule change",clarification:"Wording",site:"Site"};
function clone(o){return JSON.parse(JSON.stringify(o));}
function now(){return new Date().toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});}
function today(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());}
function seed(){var S=window.RM_SEED;
  return {v:1,site:clone(SITE_JA),news:clone(S.news),usedIds:clone(S.usedIds),
    chapters:S.ja.chapters.map(function(c){return {id:c.id,color:COLORS[c.id]||"#e4e0f4",pub:clone(c),at:"2026/12/16 23:00",editedAt:null,draft:null,history:[]};})};}
function emit(state,msg){try{window.dispatchEvent(new CustomEvent("rm:sync",{detail:{state:state,msg:msg||""}}));}catch(e){}}

/* ---------- サーバーとのやりとり ---------- */
/* 公開ページと Worker を別の場所に置くときは、config.js の RM_API に Worker のURLが入る。
   別サイトのクッキーは使えないので、ログインの印は sessionStorage に置いて Authorization で送る(タブを閉じると消える) */
var API=(window.RM_API||"").replace(/\/$/,""),TOK="rm_book_token",COPY="rm_book_copy",offline=false;
function token(v){try{if(v===undefined)return sessionStorage.getItem(TOK)||"";if(v)sessionStorage.setItem(TOK,v);else sessionStorage.removeItem(TOK);}catch(e){}return "";}
var twSave=true,server=false,admin=false,doc=null,version=0,pending=null,chain=Promise.resolve(),timer=null;
function api(path,opt){opt=opt||{};opt.credentials=API?"omit":"same-origin";
  var simple=API&&!opt.method&&path.indexOf("/api/admin")!==0&&path!=="/api/me"; // 読むだけの通信は、事前確認の通信が要らない形にする
  opt.headers=Object.assign(simple?{}:{"x-rm":"1"},opt.headers||{});if(API&&!simple&&token())opt.headers.authorization="Bearer "+token();
  if(opt.body&&typeof opt.body!=="string"){opt.body=JSON.stringify(opt.body);opt.headers["content-type"]="application/json";}
  return fetch(API+path,opt).then(function(r){var ct=r.headers.get("content-type")||"";if(ct.indexOf("application/json")<0)throw new Error("no api");return r.json().then(function(j){j._status=r.status;return j;});});}
function pull(){return api(admin?"/api/admin/state":"/api/state").then(function(j){if(j._status!==200)throw new Error(j.error||"load");doc=j.doc;version=j.version;offline=false;if(API&&!admin)try{LS.setItem(COPY,JSON.stringify(doc));}catch(e){}});}
/* 保存は順番に1つずつ送る。間を置いて最後の内容だけ送る */
function flush(){clearTimeout(timer);timer=null;if(!pending)return chain;var d=pending;pending=null;emit("saving");
  chain=chain.then(function(){return api("/api/admin/state",{method:"PUT",body:{version:version,doc:d}});}).then(function(j){
    if(j._status===200){version=j.version;emit("saved");}
    else if(j._status===409){emit("conflict",j.error+" 画面を読み込み直すと最新の内容になります(この画面でまだ送れていない分は消えます)。");}
    else if(j._status===401){admin=false;token("");emit("error",j.error);}
    else emit("error",j.error||"保存できませんでした。");
  },function(){pending=pending||d;emit("error","保存できませんでした。通信を確かめてください。次に変更したときに送り直します。");});
  return chain;}

var params=new URLSearchParams(location.search),wantAdmin=/admin(\.html)?$/.test(location.pathname)||params.get("preview")==="1";
var ready=(location.protocol==="file:"?Promise.reject():api("/api/version")).then(function(j){if(typeof j.version!=="number")throw 0;server=true;twSave=!!j.tw;
    return wantAdmin?api("/api/me").then(function(m){admin=!!m.admin;}):null;}).then(pull)
  .catch(function(){doc=null;server=false;if(!API)return;
    /* 別の場所の Worker につながらない: 前に読めた内容(無ければ最初の内容)を出し、そのことを知らせる */
    server=true;offline=true;admin=false;version=-1;try{doc=JSON.parse(LS.getItem(COPY));}catch(e){}if(!doc)doc=seed();});

function load(){if(server)return clone(doc);try{var d=JSON.parse(LS.getItem(KEY));if(d&&d.v===1)return d;}catch(e){}var s=seed();try{LS.setItem(KEY,JSON.stringify(s));}catch(e){}return s;}
function save(d){if(server){doc=clone(d);pending=doc;clearTimeout(timer);timer=setTimeout(flush,400);return;}LS.setItem(KEY,JSON.stringify(d));}
function isAdmin(){return server?admin:Number(LS.getItem(SES))>Date.now();}
/* ---------- 英語版 ----------
   運営が訳した英語(data/seed.js)と日本語が同じ所は、その英語を使う。変わった所と新しい所は translate.js で訳す。
   管理画面で直した英語(r.en = {ja:元の日本語, text:英語})は、元の日本語が変わらない間だけ使う。 */
var OFF=null,TR={},LOCAL={};
/* TR: 学習済みモデルの訳 {日本語: 英語 | {d:下書き, why:理由}}。管理画面が作って保存する。LOCAL: 読む人のブラウザで訳したもの */
function trOf(s){var v=TR[s];return typeof v==="string"?v:LOCAL[s]||"";}
function isJa(s){return /[\u3040-\u30ff\u3400-\u9fff]/.test(s||"");}
function official(){if(OFF)return OFF;var S=window.RM_SEED,p=[];OFF={r:{},c:{},fig:{},cat:{}};
  S.ja.chapters.forEach(function(c){var e=S.en.chapters.filter(function(x){return x.id===c.id;})[0];if(!e)return;OFF.c[c.id]={ja:c,en:e};
    ["title","subtitle","desc"].forEach(function(k){p.push([c[k],e[k]]);});
    var m={};e.groups.forEach(function(g){g.rules.forEach(function(r){m[r.id]=r;});});
    c.groups.forEach(function(g){var h=e.groups.filter(function(x){return x.sectionKey===g.sectionKey;})[0];if(h)p.push([g.title,h.title]);
      g.rules.forEach(function(r){var q=m[r.id];if(!q)return;OFF.r[r.id]={ja:r,en:q};p.push([r.text,q.text]);if(r.fineName)p.push([r.fineName,q.fineName]);if(r.fineCategory)OFF.cat[r.fineCategory]=q.fineCategory;
        (r.images||[]).forEach(function(im,i){if(q.images&&q.images[i])OFF.fig[im.src]=q.images[i];});});});});
  (S.ja.territoryEvents||[]).forEach(function(t,i){var u=(S.en.territoryEvents||[])[i];if(u&&u.id===t.id&&u.items.length===t.items.length)t.items.forEach(function(x,k){p.push([x.title,u.items[k].title],[x.body,u.items[k].body]);});});
  S.news.forEach(function(n){p.push([n.title.ja,n.title.en]);});
  window.RMTranslate.train(p);return OFF;}
function enTitle(s){return s?window.RMTranslate.title(s)||trOf(s).replace(/\.$/,"")||s:s;}
/* ルール1つの英語。{text, how} how: "official" | "manual" | "auto" | "" (訳せなかった) */
function enText(r){var o=official().r[r.id];if(r.en&&r.en.ja===r.text&&r.en.text)return {text:r.en.text,how:"manual"};if(o&&o.ja.text===r.text)return {text:o.en.text,how:"official"};
  var m=/^(.+?)\s*[｜|]\s*必要PD\s*(.+?)\s*[／\/]\s*犯罪側\s*(.+?)\s*[／\/]\s*PD対応\s*(.+)$/.exec(r.text);
  if(m){var n=window.RMTranslate.title(m[1]),f=function(x){return x.replace(/(\d+)人/g,"$1").replace(/なし/,"None").replace(/制限None/,"No limit");};if(n)return {text:n+" ｜ Required PD "+f(m[2])+" ／ Criminal cap "+f(m[3])+" ／ PD cap "+f(m[4]),how:"auto"};}
  if(r.fineName!=null){var a=window.RMTranslate.title(r.fineName);return a?{text:a+": ¥"+Number(r.amountYen).toLocaleString("en-US"),how:"auto",name:a}:{text:"",how:""};}
  var t=trOf(r.text)||window.RMTranslate.text(r.text),v=TR[r.text];return t?{text:t,how:"auto"}:{text:"",how:"",draft:v&&v.d||"",why:v&&v.why||""};}
/* まだモデルで訳していない文を集める(運営の訳・手で直した英語・訳し済みは除く)。keep は、いま使っている文すべて */
function enMissing(d,pubOnly){TR=d.tr||{};official();var need=[],keep={};
  function title(s){if(!s||!isJa(s))return;keep[s]=1;if(!(s in TR)&&!LOCAL[s]&&!window.RMTranslate.title(s))need.push(s);}
  function body(s){if(!s||!isJa(s))return;keep[s]=1;if(!(s in TR)&&!LOCAL[s]&&!window.RMTranslate.memory(s))need.push(s);}
  d.chapters.forEach(function(c){if(c.off==="removed")return;(pubOnly?[c.off?null:c.pub]:[c.off?null:c.pub,c.draft]).forEach(function(p){if(!p)return;var O=OFF.c[c.id];
    ["title","subtitle","desc"].forEach(function(k){if(!O||O.ja[k]!==p[k])title(p[k]);});
    p.groups.forEach(function(g){title(g.title);g.rules.forEach(function(r){var e=enText(r);if(e.how==="official"||e.how==="manual")return;if(r.fineName!=null){title(r.fineName);return;}if(/[｜|]\s*必要PD/.test(r.text)){title(r.text.split(/\s*[｜|]/)[0]);return;}body(r.text);});});});});
  d.news.concat(pubOnly?[]:d.draftNews||[]).forEach(function(n){if(!n.title.en)title(n.title.ja);if(n.summary&&n.summary.ja&&!n.summary.en)n.summary.ja.split("\n").forEach(function(l){body(newsLine(l));});});
  [d.tw,pubOnly?null:d.draftTw].forEach(function(l){(l||[]).forEach(function(e){e.items.forEach(function(i){title(i.title);if(!(i.en&&i.en.ja===i.body))body(i.body);});});});
  [d.site,pubOnly?null:d.draftSite].forEach(function(s){if(s)["h1","lead","mustText"].forEach(function(k){if(s[k]!==SITE_JA[k])body(s[k]);});});
  return {need:need.filter(function(x,i,a){return a.indexOf(x)===i;}),keep:keep};}
function newsLine(l){var m=/^(?:追加|変更|削除)[:：]\s*RM-\d\d-\d+\s*(.*)$/.exec(l)||/^→\s*(.*)$/.exec(l);return m?m[1]:l;}
function enRule(r){var O=official(),o=O.r[r.id],e=enText(r),q;if(e.how==="official"&&(r.fineName==null||r.amountYen===o.ja.amountYen)&&(r.url||"")===(o.ja.url||""))return clone(o.en);
  q=clone(r);delete q.en;delete q.bold;delete q.headingLead;
  if(e.text){q.text=e.text;if(e.how==="auto")q.orig=r.text;}else q.noEn=true;
  if(r.fineName!=null){q.fineName=e.name||(e.how==="official"?o.en.fineName:window.RMTranslate.title(r.fineName)||r.fineName);q.fineCategory=O.cat[r.fineCategory]||enTitle(r.fineCategory);}
  if(q.images)q.images=q.images.map(function(im){return O.fig[im.src]?clone(O.fig[im.src]):im;});
  if(q.reference)q.reference.text=o&&o.ja.reference&&o.ja.reference.text===q.reference.text?o.en.reference.text:enTitle(q.reference.text);
  return q;}
function enChapter(src){var O=official().c[src.id],c=clone(src);
  ["title","subtitle","desc"].forEach(function(k){c[k]=O&&O.ja[k]===src[k]?O.en[k]:enTitle(src[k]);});
  c.groups=src.groups.map(function(g){var o=O&&O.ja.groups.filter(function(x){return x.sectionKey===g.sectionKey;})[0],h=o&&O.en.groups.filter(function(x){return x.sectionKey===g.sectionKey;})[0],n=h?clone(h):clone(g);
    n.title=h&&o.title===g.title?h.title:enTitle(g.title);n.rules=g.rules.map(enRule);return n;});
  c.stale=c.groups.some(function(g){return g.rules.some(function(r){return r.orig||r.noEn;});});return c;}
function enNews(n){n=clone(n);if(!n.title.en)n.title.en=enTitle(n.title.ja);
  if(n.summary&&n.summary.ja&&!n.summary.en)n.summary.en=n.summary.ja.split("\n").map(function(l){var m=/^(追加|変更|削除)[:：]\s*(RM-\d\d-\d+)\s*(.*)$/.exec(l),a=/^→\s*(.*)$/.exec(l);
    function tr(s){return s?trOf(s)||window.RMTranslate.text(s)||s:"";}
    return m?{追加:"Added",変更:"Changed",削除:"Removed"}[m[1]]+": "+m[2]+" "+tr(m[3]):a?"→ "+tr(a[1]):tr(l);}).join("\n");return n;}
function enSite(s){var o={};Object.keys(SITE_JA).forEach(function(k){o[k]=k==="mustHref"||k==="discord"?s[k]:s[k]===SITE_JA[k]?SITE_EN[k]:trOf(s[k])||window.RMTranslate.text(s[k]||"")||s[k];});return o;}
/* シマトリの開催回 [{id,start,end,items:[{title,body,en?}]}]。まだ一度も編集していなければ、最初の内容を使う */
function twOf(d,draft){var e=draft&&d.draftTw||d.tw;return clone(e||(window.RM_SEED.ja.territoryEvents||[]));}
function twEn(list){return list.map(function(e){e.items=e.items.map(function(i){var x=enText({text:i.body,en:i.en}),known=window.RMTranslate.memory(i.body);
  return {title:enTitle(i.title),body:x.text||i.body,ja:!x.text,orig:x.how==="auto"&&!known?i.body:""};});return e;});}
/* Discord の招待リンク。形が違うものは出さない。空なら載せない */
function dcOk(u){return /^https:\/\/(discord\.gg|discord\.com\/invite)\/[\w-]+$/.test(u||"");}
/* 公開サイトが読むデータ。preview=true かつ管理者のときだけ下書きを使う */
function view(lang,preview){var d=load(),S=window.RM_SEED;TR=d.tr||{};var pv=!!(preview&&isAdmin());
  /* まだ公開していない章と、サイトから外した章は出さない。プレビューでは、下書き・外す予定・並び順の案を反映する */
  var shown=d.chapters.filter(function(c){return pv?(c.off?c.off==="new"&&c.draft:!c.removing):!c.off;});
  if(pv&&d.draftOrder)shown.sort(function(a,b){return d.draftOrder.indexOf(a.id)-d.draftOrder.indexOf(b.id);});
  var chapters=shown.map(function(c){var src=(pv&&c.draft)?c.draft:c.pub,o;
    o=lang==="en"?enChapter(src):clone(src);
    o.cat=src.cat||CATS[c.id]||"other";    o.color=c.color;o.editedAt=c.editedAt;return o;});
  var news=(pv&&d.draftNews)?d.draftNews:d.news;
  if(lang==="en")news=news.map(enNews);
  var site=clone((pv&&d.draftSite)?d.draftSite:d.site);if(site.discord===undefined)site.discord=SITE_JA.discord;if(!dcOk(site.discord))site.discord="";if(lang==="en")site=enSite(site);
  return {chapters:chapters,news:clone(news),site:clone(site),territory:lang==="en"?(official(),twEn(twOf(d,pv))):twOf(d,pv),preview:pv,lang:lang};}
/* 公開サイト: ほかの人(Discordからも)が公開したら、開いているページも書き換える(30秒ごとに確認) */
function watch(cb){if(server){setInterval(function(){if(document.hidden)return;api("/api/version").then(function(j){if(j.version!==version&&!pending&&!timer)pull().then(function(){cb();});}).catch(function(){});},30000);}
  window.addEventListener("storage",function(e){if(e.key===KEY)cb();});}
window.addEventListener("pagehide",function(){if(pending)flush();});

window.RMStore={ready:ready.then(function(){return server;}),load:load,save:save,view:view,watch:watch,flush:flush,now:now,today:today,clone:clone,KINDS:KINDS,KINDS_EN:KINDS_EN,KEY:KEY,
  isServer:function(){return server;},twOf:twOf,canTw:function(){return twSave;},dcOk:dcOk,DISCORD:SITE_JA.discord,isOffline:function(){return offline;},CATS:CATS,COLORS:Object.keys(COLORS).sort().map(function(k){return COLORS[k];}),
  reset:function(){if(server){clearTimeout(timer);pending=null;return chain=chain.then(function(){return api("/api/admin/reset",{method:"POST"});}).then(function(j){if(j._status!==200)throw new Error(j.error);doc=j.doc;version=j.version;});}
    LS.removeItem(KEY);load();return Promise.resolve();},
  exportJSON:function(){return JSON.stringify(load(),null,2);},
  importJSON:function(t){var d=JSON.parse(t);if(!d||d.v!==1||!Array.isArray(d.chapters)||!Array.isArray(d.news)||!d.site)throw new Error("形式が違います");if(!d.usedIds)d.usedIds=load().usedIds;save(d);},
  isAdmin:isAdmin,enText:enText,enMissing:enMissing,setTr:function(t){TR=t||{};},addLocal:function(ja,en){LOCAL[ja]=en;},
  /* ログインは Promise で {ok, error} を返す */
  login:function(pw){if(server)return api("/api/login",{method:"POST",body:{password:pw}}).then(function(j){if(!j.ok)return {ok:false,error:j.error};if(API)token(j.token);admin=true;return pull().then(function(){return {ok:true};});});
    if(pw===DEMO_PASSWORD){LS.setItem(SES,String(Date.now()+2*60*60*1000));return Promise.resolve({ok:true});}return Promise.resolve({ok:false,error:"パスワードが違います。もう一度入れてください。"});},
  logout:function(){if(server){return flush().then(function(){return api("/api/logout",{method:"POST"});}).then(function(){token("");admin=false;return pull();});}LS.removeItem(SES);return Promise.resolve();},
  lang:function(v){if(v){LS.setItem(LANG,v);return v;}return LS.getItem(LANG)==="en"?"en":"ja";},
  demoPassword:DEMO_PASSWORD};
})();
