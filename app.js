/* RM ルールブック 公開サイト。ハッシュで画面を切り替える
   #/            トップ
   #/c/03        章(#/c/03/sec-03-05 で見出しの位置へ)
   #/r/RM-01-001 ルール1件(その章を開いて印を付ける)
   #/search?q=   検索
   #/updates     更新履歴
   #/rules       全部の章と見出し */
(function(){"use strict";
var $=function(id){return document.getElementById(id);};
var main=$("main"),qIn=$("q");
var PREVIEW=new URLSearchParams(location.search).get("preview")==="1";
var lang=RMStore.lang(),V;
var T={
 ja:{discord:"Discordに参加する",groups:[["all","みんなが読むルール"],["crime","犯罪とギャングのルール"],["job","仕事ごとのルール"],["other","そのほかのルール"]],jaOnly:"",offline:"最新の内容を読み込めませんでした。前に読み込んだ内容を表示しています。",
  chUnit:"章",updated:"最終更新",scenesLead:"いまの状況に近いものを選ぶと、読むルールへ進みます。",endTitle:"参加する前に、まずここから",endLead:"サーバールールは、参加する人全員が読む基本のルールです。",slide:function(n){return n+"枚目の写真を見る";},pause:"写真の切り替えを止める",play:"写真の切り替えを再開する",
  home:"トップ",menu:"メニュー",close:"閉じる",searchShort:"ルールを検索",navs:[["ルール一覧","#/rules"],["参加人数","#/c/06"],["補填の申請","#/c/05"],["はじめての方へ","#/c/01"],["更新履歴","#/updates"]],
  latest:"最新の更新",readLatest:"更新の中身を読む",firstNote:"参加する前に全員が読むルール",read:function(x){return x+"を読む";},cnt:function(n){return "(全"+n+"項目)";},unit:"項目",rulesLead:function(c,n){return "全"+c+"章、"+n+"項目です。";},
  chapters:"ルール一覧",
  scenes:"場面から探す",news:"最近の更新",allNews:"すべての更新履歴",items:"項目",search:"ルールを検索",searchPh:"ルールを検索(例: 犯罪禁止時間)",
  results:function(n,q){return "「"+q+"」に当てはまるルール: "+n+"件";},none:"当てはまるルールがありません。ことばを短くするか、別の言い方で探してください。",
  searchHint:function(n){return "ことばを入れると、全"+n+"項目から探します。";},copy:"この項目へのリンクをコピー",copied:"リンクをコピーしました",copyFail:"コピーできませんでした。アドレスバーのURLを共有してください。",
  prev:"前の章",next:"次の章",inThis:"この章の見出し",fig:"図解(押すと大きく見られます)",openSheet:"別のタブで開きます",see:"参照",
  updates:"更新履歴",updatesLead:"ルールとサイトの変更点です。新しいものが上にあります。",all:"すべて",related:"関係する箇所",
  nextTw:"次のシマトリ",twRules:"開催回のルールを見る",twTitle:"開催回ごとのルール",twPast:"終わった回",twNone:"予定されている回はありません。",
  colCrime:"犯罪",colReq:"必要なPD",colCrim:"犯罪側の上限",colPd:"PD対応の上限",colFine:"罪状",colAmt:"罰金額",
  nmt:"",auto:"",noEn:"",orig:"",foot:"12月16日に公開された内容(327項目)をもとにした試作サイトです。正式なルールは運営の発表を確認してください。",admin:"管理者ログイン",
  preview:"公開前のプレビューです(管理者だけに表示されています)。まだサイトには出ていません。",pick:"章を選ぶ",zoom:"閉じる",
  scenesList:[["初めて参加する前に","#/c/01","サーバールール"],["犯罪に参加する前に","#/c/03","犯罪ルール"],["強盗の人数を確かめる","#/c/06","PD・犯罪者参加人数"],["補填を申請するとき","#/c/05","補填・その他"],["罰金額を調べる","#/c/09/sec-09-06","PDルール"],["仕事を選ぶ・就職する","#/c/02","職業・市民区分"]],
  wd:["日","月","火","水","木","金","土"]},
 en:{discord:"Join our Discord",groups:[["all","For everyone"],["crime","Crime and gangs"],["job","Rules by job"],["other","Other rules"]],jaOnly:"This chapter was translated automatically. If anything is unclear, the Japanese text decides.",offline:"Could not load the latest version. Showing an earlier copy.",
  chUnit:"chapters",updated:"Last updated",scenesLead:"Pick the situation closest to yours to go to the rules you need.",endTitle:"Start here before you join",endLead:"The Server Rules are the basics that everyone reads.",slide:function(n){return "Show photo "+n;},pause:"Pause the photos",play:"Resume the photos",
  home:"Home",menu:"Menu",close:"Close",searchShort:"Search rules",navs:[["All rules","#/rules"],["Headcounts","#/c/06"],["Compensation","#/c/05"],["New here","#/c/01"],["Updates","#/updates"]],
  latest:"Latest update",readLatest:"Read the update",firstNote:"Everyone reads this before joining",read:function(x){return "Read "+x;},cnt:function(n){return " ("+n+" rules)";},unit:"rules",rulesLead:function(c,n){return c+" chapters, "+n+" rules.";},
  chapters:"All rules",
  scenes:"Find by situation",news:"Recent updates",allNews:"All updates",items:"rules",search:"Search rules",searchPh:"Search rules",
  results:function(n,q){return n+" rules match “"+q+"”";},none:"No rules match. Try a shorter or different word.",
  searchHint:function(n){return "Type a word to search all "+n+" rules.";},copy:"Copy link to this rule",copied:"Link copied",copyFail:"Could not copy. Share the URL in the address bar.",
  prev:"Previous",next:"Next",inThis:"In this chapter",fig:"Figures (tap to enlarge)",openSheet:"Opens in a new tab",see:"See",
  updates:"Updates",updatesLead:"Changes to the rules and this site, newest first.",all:"All",related:"Related sections",
  nextTw:"Next Territory War",twRules:"See session rules",twTitle:"Rules for each session",twPast:"Past sessions",twNone:"No sessions scheduled.",
  colCrime:"Crime",colReq:"PD required",colCrim:"Criminal cap",colPd:"PD cap",colFine:"Offense",colAmt:"Fine",
  stale:"Some rules in this chapter were translated automatically. If anything is unclear, the Japanese text decides.",auto:"Automatic translation. Japanese original:",nmt:"Translate the Japanese rules here (about 50 MB, first time only)",noEn:"No checked English translation yet. Please ask staff if you need help with this rule.",
  foot:"Prototype based on the rules published on Dec 16 (327 rules). Check official announcements for the final rules.",admin:"Admin login",
  preview:"Preview for admins only. Not published yet.",pick:"Choose a chapter",zoom:"Close",
  scenesList:[["Before you first join","#/c/01","Server Rules"],["Before taking part in a crime","#/c/03","Crime Rules"],["Check robbery headcounts","#/c/06","PD & Criminal Participant Limits"],["Applying for compensation","#/c/05","Compensation & Other"],["Look up fines","#/c/09/sec-09-06","PD Rules"],["Choosing a job","#/c/02","Jobs & Citizen Status"]],
  wd:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}};
function t(k){return T[lang][k];}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function toast(msg){var e=$("toast");e.textContent=msg;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on");},2600);}
function ruleCount(c){return c.groups.reduce(function(n,g){return n+g.rules.length;},0);}
function chap(id){for(var i=0;i<V.chapters.length;i++)if(V.chapters[i].id===id)return V.chapters[i];return null;}
function md(s){var p=s.split("-");return lang==="ja"?Number(p[1])+"月"+Number(p[2])+"日":new Date(s+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"});}
function linkLabel(h){var m=h.match(/^#\/c\/(\d\d)(?:\/(sec-[\d-]+))?/);if(!m)return h;var c=chap(m[1]);if(!c)return h;
  if(m[2]){for(var i=0;i<c.groups.length;i++)if(c.groups[i].sectionKey===m[2])return c.title+" / "+c.groups[i].title;}return c.title;}

/* ---------- ルール本文 ---------- */
function hl(s,q){var e=esc(s);if(!q)return e;var i=s.toLowerCase().indexOf(q.toLowerCase());if(i<0)return e;
  return esc(s.slice(0,i))+"<mark>"+esc(s.slice(i,i+q.length))+"</mark>"+esc(s.slice(i+q.length));}
function ruleText(r,q){var s=r.text,bold=(r.bold||[]).filter(function(b){return b&&s.indexOf(b)>-1;});
  /* 「※」以降は補足として行を分ける */
  var parts=s.split(/(?=※)/);var mainTxt=parts.shift(),notes=parts;
  function fmt(x){var h=hl(x,q);bold.forEach(function(b){var eb=esc(b);if(h.indexOf(eb)>-1)h=h.replace(eb,"<strong>"+eb+"</strong>");});return lang==="ja"?h.replace(/禁止|BAN/g,'<b class="ng">$&</b>'):h;}
  var out='<p class="rt">'+fmt(mainTxt)+"</p>";
  if(notes.length)out+=notes.map(function(n){return '<p class="note">'+fmt(n)+"</p>";}).join("");
  if(r.noEn)out='<div lang="ja">'+out+'</div><p class="auto">'+t("noEn")+"</p>";
  else if(r.orig)out+='<p class="auto">'+t("auto")+' <span lang="ja">'+esc(r.orig)+"</span></p>";
  return out;}
/* 図解の縦横(読み込む前に場所を空けておき、見出しへ飛んだときの位置ずれを防ぐ) */
var FIG={"01":[1672,941],"02":[1600,900],"03":[1168,830],"04":[1724,1040],"05":[1726,1029],"06":[1448,1086],"07":[1600,710],"08":[1600,716],"09":[1600,716],"10":[1600,716]};
function figSize(src){var m=/fig(\d\d)\.webp$/.exec(src),z=m&&FIG[m[1]];return z?' width="'+z[0]+'" height="'+z[1]+'"':"";}
function ruleExtras(r){var h="";
  if(r.url&&/^https:\/\//.test(r.url))h+='<p class="ext"><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.text)+' <span class="sr-only">('+t("openSheet")+")</span>↗</a></p>";
  if(r.reference&&/^#\//.test(r.reference.href)&&hasChap(r.reference.href))h+='<p class="ref"><a href="'+esc(r.reference.href)+'">'+t("see")+": "+esc(r.reference.text)+"</a></p>";
  if(r.images&&r.images.length)h+='<div class="figs" aria-label="'+t("fig")+'">'+r.images.map(function(im){
    return '<figure><button type="button" class="fig" data-src="'+esc(im.src)+'" data-cap="'+esc(im.caption||im.alt)+'"><img src="'+esc(im.src)+'" alt="'+esc(im.alt)+'"'+figSize(im.src)+' loading="lazy" decoding="async"></button><figcaption>'+esc(im.caption||im.alt)+"</figcaption></figure>";}).join("")+"</div>";
  return h;}
function idBtn(id){return '<button type="button" class="rid" data-copy="'+esc(id)+'" title="'+t("copy")+'"><span class="sr-only">'+t("copy")+": </span>"+esc(id)+"</button>";}
function ruleLi(r,q){var body=r.url?ruleExtras(r):ruleText(r,q)+ruleExtras(r);return '<li id="'+esc(r.id)+'"><div class="rb">'+body+"</div>"+idBtn(r.id)+"</li>";}

/* 参加人数の表(「名前 ｜ 必要PD 5人 ／ 犯罪側 10人 ／ PD対応 12人」の形) */
function countRow(r){var m=r.text.split(/\s*[｜|]\s*/);if(m.length!==2)return null;var v=m[1].split(/\s*[／\/]\s*/);if(v.length!==3)return null;
  v=v.map(function(x){return x.replace(/^(必要PD|犯罪側|PD対応|Required PD|Criminal cap|PD cap)\s*/,"");});return [m[0].trim()].concat(v);}
function isCount(g){return g.rules.length&&g.rules.every(function(r){return countRow(r);});}
function countTable(g){return '<div class="tbl"><table class="cnt"><thead><tr><th scope="col">'+t("colCrime")+'</th><th scope="col">'+t("colReq")+'</th><th scope="col">'+t("colCrim")+'</th><th scope="col">'+t("colPd")+'</th><th scope="col" class="idc"><span class="sr-only">ID</span></th></tr></thead><tbody>'+
  g.rules.map(function(r){var c=countRow(r);return '<tr id="'+esc(r.id)+'"><th scope="row">'+esc(c[0])+"</th><td>"+esc(c[1])+"</td><td>"+esc(c[2])+"</td><td>"+esc(c[3])+'</td><td class="idc">'+idBtn(r.id)+"</td></tr>";}).join("")+"</tbody></table></div>";}
function isFine(g){return g.rules.length&&g.rules.every(function(r){return r.fineName&&r.amountYen!=null;});}
function fineTable(g){var cats=[],by={};g.rules.forEach(function(r){var k=r.fineCategory||"";if(!by[k]){by[k]=[];cats.push(k);}by[k].push(r);});
  return cats.map(function(k){return (k?'<h3 class="h3">'+esc(k)+"</h3>":"")+'<div class="tbl"><table class="fine"><thead><tr><th scope="col">'+t("colFine")+'</th><th scope="col" class="num">'+t("colAmt")+'</th><th scope="col" class="idc"><span class="sr-only">ID</span></th></tr></thead><tbody>'+
    by[k].map(function(r){return '<tr id="'+esc(r.id)+'"><th scope="row">'+esc(r.fineName)+'</th><td class="num">'+(lang==="ja"?Number(r.amountYen).toLocaleString("ja-JP")+"円":"¥"+Number(r.amountYen).toLocaleString("en-US"))+'</td><td class="idc">'+idBtn(r.id)+"</td></tr>";}).join("")+"</tbody></table></div>";}).join("");}

/* シマトリの開催回 */
function jst(s){return Date.parse(s+":00+09:00");}
function twWhen(e){var p=e.start.split("T"),q=p[0].split("-"),w=new Date(p[0]+"T12:00:00+09:00").getUTCDay();
  return (lang==="ja"?Number(q[1])+"月"+Number(q[2])+"日("+T.ja.wd[w]+")":md(p[0])+" ("+T.en.wd[w]+")")+" "+p[1]+"〜"+e.end.split("T")[1];}
function twUpcoming(){var n=Date.now();return V.territory.filter(function(e){return jst(e.end)>=n;}).sort(function(a,b){return a.start.localeCompare(b.start);});}
function twBlock(){var up=twUpcoming(),n=Date.now(),past=V.territory.filter(function(e){return jst(e.end)<n;});
  function card(e){return '<div class="tw"><p class="tw-when">'+esc(twWhen(e))+'</p><dl>'+e.items.map(function(i){return "<dt>"+esc(i.title)+"</dt><dd"+(i.ja?' lang="ja"':"")+">"+esc(i.body)+(i.orig?'<p class="auto">'+t("auto")+' <span lang="ja">'+esc(i.orig)+"</span></p>":"")+"</dd>";}).join("")+"</dl></div>";}
  return '<section class="tw-box" aria-labelledby="tw-h"><h3 class="h3" id="tw-h">'+t("twTitle")+"</h3>"+(up.length?up.map(card).join(""):'<p class="note">'+t("twNone")+"</p>")+
    (past.length?"<details><summary>"+t("twPast")+"("+past.length+")</summary>"+past.map(card).join("")+"</details>":"")+"</section>";}

/* ---------- 画面 ---------- */
function crumbs(items){return '<nav class="crumb-bar" aria-label="'+(lang==="ja"?"パンくずリスト":"Breadcrumb")+'"><ol class="crumbs">'+items.map(function(it,i){
  return i===items.length-1?'<li aria-current="page">'+esc(it[0])+"</li>":'<li><a href="'+esc(it[1])+'">'+esc(it[0])+"</a></li>";}).join("")+"</ol></nav>";}

/* ロゴの波。帯の境目に使う */
var WAVE='<svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 62C160 10 320 10 480 62s320 52 480 0 320-52 480 0v58H0z"/></svg>';
/* 章ごとの写真。images/photos/ の同じ名前のファイルを入れ替えると変わる */
var PHOTO={"01":"stage","02":"stage","12":"cafe"};
function photo(id){return "images/photos/"+(PHOTO[id]||"sunset")+".jpg";}
function total(){return V.chapters.reduce(function(n,c){return n+ruleCount(c);},0);}
function head(title,lead,items,o){o=o||{};return '<header class="chead'+(o.img?" hasimg":"")+'"><div class="in">'+crumbs(items)+(o.sub?'<p class="csub">'+o.sub+"</p>":"")+"<h1><span>"+title+"</span>"+'</h1><p class="clead"'+(o.live?' role="status"':"")+">"+lead+"</p>"+(o.more||"")+"</div>"+(o.img?'<div class="cimg"><img src="'+o.img+'" alt=""></div>':"")+WAVE+"</header>";}
/* 冒頭で切り替わる写真 */
var HERO=["sunset","rip","cafe","aether"],slideNo=0,slideTimer=null,slideOn=!window.matchMedia("(prefers-reduced-motion:reduce)").matches;
function showSlide(n,byHand){slideNo=n%HERO.length;document.querySelectorAll(".shot img").forEach(function(im,i){im.classList.toggle("on",i===slideNo);});
  document.querySelectorAll("[data-slide]").forEach(function(b,i){b.setAttribute("aria-pressed",i===slideNo?"true":"false");});if(byHand)playSlides(false);}
function playSlides(on){slideOn=on;clearInterval(slideTimer);var b=document.querySelector("[data-play]");if(!b)return;
  b.dataset.play=on?"off":"on";b.setAttribute("aria-label",t(on?"pause":"play"));if(on)slideTimer=setInterval(function(){if(!document.hidden)showSlide(slideNo+1);},6000);}
function slides(){clearInterval(slideTimer);if(document.querySelector(".shot")){showSlide(slideNo);playSlides(slideOn);}}
/* 章をまとまりに分ける(分け方は管理画面で章ごとに選ぶ) */
function chapterGroups(){return t("groups").map(function(g){return [g[1],V.chapters.filter(function(c){return c.cat===g[0];})];}).filter(function(g){return g[1].length;});}
/* 章への行き先のうち、その章がサイトにあるものだけ残す */
function hasChap(h){var m=/^#\/c\/(\d\d)/.exec(h);return !m||!!chap(m[1]);}
/* Discord の招待(行き先は管理画面の「トップの文章」で変える。空なら出さない) */
function dcBtn(cls){var u=V.site.discord;return u?'<a class="btn '+cls+'" href="'+esc(u)+'" target="_blank" rel="noopener">'+t("discord")+"</a>":"";}
function home(){var s=V.site,up=twUpcoming()[0],n=V.news[0],K=lang==="ja"?RMStore.KINDS:RMStore.KINDS_EN;
  var lines=lang==="ja"?s.h1.split(/(?<=、)(?=.)/):[s.h1];
  var h='<section class="hero"><div class="moon"></div><div class="shot">'+HERO.map(function(x,i){return '<img src="images/photos/'+x+'.jpg" alt=""'+(i===slideNo?' class="on"':"")+">";}).join("")+"</div>"+WAVE+
    '<div class="in"><div class="htx"><h1'+(s.h1.length>(lang==="ja"?18:30)?' class="long"':"")+">"+lines.map(function(x){return '<span class="mk">'+esc(x)+"</span>";}).join("<br>")+'</h1><p class="lead">'+esc(s.lead)+"</p>"+(hasChap(s.mustHref)?'<a class="btn must" href="'+esc(s.mustHref)+'">'+esc(s.mustText)+"</a>":"")+dcBtn("line dc")+"</div>"+
    '<div class="dots">'+HERO.map(function(x,i){return '<button type="button" data-slide="'+i+'" aria-label="'+t("slide")(i+1)+'"></button>';}).join("")+'<button type="button" class="play" data-play="off"></button></div></div></section>';
  h+='<div class="facts"><dl class="in"><div><dt>'+t("chapters")+"</dt><dd><b>"+V.chapters.length+"</b>"+t("chUnit")+" <b>"+total()+"</b>"+t("unit")+"</dd></div>"+
    (n?'<div class="hotf"><dt>'+t("updated")+"</dt><dd><b>"+esc(n.date.slice(5).replace("-","."))+"</b></dd></div>":"")+
    (up?'<div><dt>'+t("nextTw")+'</dt><dd class="tw1">'+esc(twWhen(up))+"</dd></div>":"")+"</dl></div>";
  h+='<section class="ways" aria-labelledby="h-way"><div class="in"><div class="wtx"><h2 class="ttl" id="h-way"><span class="mk">'+t("scenes")+"</span></h2><p>"+t("scenesLead")+'</p></div><div class="ring"><div class="rmark">'+RMIcons.logo+"</div><ul>"+
    t("scenesList").filter(function(x){return hasChap(x[1]);}).map(function(x){return '<li><a href="'+x[1]+'">'+RMIcons.icon(x[1].slice(4,6))+"<b>"+esc(x[0])+"</b></a></li>";}).join("")+"</ul></div></div></section>";
  h+='<section class="in fresh" aria-labelledby="h-new"><div><h2 class="ttl" id="h-new"><span class="mk">'+t("news")+'</span></h2><a class="btn line" href="#/updates">'+t("allNews")+"</a></div><ul>"+
    V.news.slice(0,4).map(function(x){return '<li><a class="arr" href="#/updates/'+esc(x.id)+'"><time datetime="'+esc(x.date)+'">'+esc(x.date.replace(/-/g,"."))+'</time><i class="tag">'+esc(K[x.kind]||x.kind)+"</i><b>"+esc(x.title[lang]||x.title.ja)+"</b></a></li>";}).join("")+"</ul></section>";
  h+='<section class="book" aria-labelledby="h-cat">'+WAVE+'<div class="moon"></div><div class="in"><h2 class="ttl" id="h-cat"><span class="mk">'+t("chapters")+'</span></h2><div class="panel">'+chapterGroups().map(function(g,i){
    return '<h3 id="g-'+i+'">'+esc(g[0])+'</h3><ul aria-labelledby="g-'+i+'">'+g[1].map(function(c,k){return '<li><a class="arr" href="#/c/'+c.id+'">'+(!i&&!k?'<img src="'+photo(c.id)+'" alt="">':'<span class="pic">'+RMIcons.icon(c.id)+"</span>")+
      "<div><b>"+esc(c.title)+"</b><small>"+esc(c.desc||c.subtitle||"")+"</small></div></a></li>";}).join("")+"</ul>";}).join("")+"</div></div></section>";
  h+='<section class="end"><div class="moon"></div>'+WAVE+'<div class="in"><h2>'+t("endTitle")+"</h2><p>"+t("endLead")+'</p><div>'+(chap("01")?'<a class="btn" href="#/c/01">'+esc(t("read")(chap("01").title))+"</a>":"")+'<a class="btn white" href="#/rules">'+t("chapters")+"</a>"+dcBtn("white")+"</div></div></section>";
  return h;}
function rulesPage(){return head(t("chapters"),t("rulesLead")(V.chapters.length,total()),[[t("home"),"#/"],[t("chapters")]])+'<div class="in clist">'+V.chapters.map(function(c){
  return '<section><h2><a href="#/c/'+c.id+'">'+esc(c.title)+"</a></h2><p>"+esc(c.desc||c.subtitle||"")+"</p><ul>"+c.groups.map(function(g){return '<li><a href="#/c/'+c.id+"/"+esc(g.sectionKey)+'">'+esc(g.title)+"</a></li>";}).join("")+"</ul></section>";}).join("")+"</div>";}

function chapterPage(id){var c=chap(id);if(!c)return notFound();var i=V.chapters.indexOf(c),pv=V.chapters[i-1],nx=V.chapters[i+1];
  var pick='<label class="pick"><span>'+t("pick")+'</span><select id="pick">'+V.chapters.map(function(x){return '<option value="'+x.id+'"'+(x.id===id?" selected":"")+">"+esc(x.title)+"</option>";}).join("")+"</select></label>";
  var toc='<nav class="toc" aria-label="'+t("inThis")+'">'+c.groups.map(function(g){return '<a href="#/c/'+id+"/"+esc(g.sectionKey)+'">'+esc(g.title)+"<span>"+g.rules.length+"</span></a>";}).join("")+"</nav>";
  var body=c.groups.map(function(g){var inner=isCount(g)?countTable(g):isFine(g)?fineTable(g):'<ol class="rules">'+g.rules.map(function(r){return ruleLi(r);}).join("")+"</ol>";
    if(id==="07"&&g.sectionKey==="sec-07-02"&&V.territory.length)inner=twBlock()+inner;
    return '<section class="grp" id="'+esc(g.sectionKey)+'" aria-labelledby="h-'+esc(g.sectionKey)+'"><h2 id="h-'+esc(g.sectionKey)+'">'+esc(g.title)+"</h2>"+inner+"</section>";}).join("");
  var nav='<nav class="pn" aria-label="'+t("prev")+" / "+t("next")+'">'+(pv?'<a href="#/c/'+pv.id+'"><small>'+t("prev")+"</small>"+esc(pv.title)+"</a>":"<span></span>")+(nx?'<a class="next" href="#/c/'+nx.id+'"><small>'+t("next")+"</small>"+esc(nx.title)+"</a>":"")+"</nav>";
  return head(esc(c.title),esc(c.desc||"")+t("cnt")(ruleCount(c)),[[t("home"),"#/"],[t("chapters"),"#/rules"],[c.title]],{img:photo(id),sub:esc((c.subtitle||"").replace(/\s*[｜|]\s*/g," ｜ ").trim()),more:pick})+
    (c.stale||c.jaOnly?'<p class="stale" role="note"><span class="in">'+t(c.jaOnly?"jaOnly":"stale")+"</span></p>"+(lang==="en"&&c.groups.some(function(g){return g.rules.some(function(r){return r.noEn;});})?'<div class="in"><button type="button" class="btn nmt" data-nmt="1">'+t("nmt")+'</button><p class="auto" id="nmt-st" role="status"></p></div>':""):"")+'<div class="in doc">'+toc+'<div class="groups">'+body+nav+"</div></div>";}

function searchPage(q){q=(q||"").trim();var cr=[[t("home"),"#/"],[t("search")]];
  if(!q)return head(t("search"),t("searchHint")(total()),cr);
  var lq=q.toLowerCase(),n=0,out="";
  V.chapters.forEach(function(c){var hits=[];c.groups.forEach(function(g){g.rules.forEach(function(r){var hay=(r.text+" "+(r.fineName||"")+" "+r.id+" "+g.title).toLowerCase();if(hay.indexOf(lq)>-1)hits.push([g,r]);});});
    if(!hits.length)return;n+=hits.length;
    out+='<section class="hit"><h2><a href="#/c/'+c.id+'">'+esc(c.title)+"</a><small>"+hits.length+"</small></h2><ol class=\"rules\">"+hits.map(function(x){
      return '<li><div class="rb"><p class="gp">'+esc(x[0].title)+"</p>"+ruleText(x[1],q)+'</div><a class="rid" href="#/r/'+esc(x[1].id)+'">'+esc(x[1].id)+"</a></li>";}).join("")+"</ol></section>";});
  return head(t("search"),n?esc(t("results")(n,q)):t("none"),cr,{live:1})+'<div class="in one groups">'+out+"</div>";}

function updatesPage(focus,kind){var kinds=["all","rule","clarification","site"],K=lang==="ja"?RMStore.KINDS:RMStore.KINDS_EN;kind=kind||"all";
  var list=V.news.filter(function(n){return kind==="all"||n.kind===kind;});
  return head(t("updates"),t("updatesLead"),[[t("home"),"#/"],[t("updates")]])+'<div class="in one"><div class="seg" role="group" aria-label="'+t("updates")+'">'+kinds.map(function(k){
    return '<button type="button" data-kind="'+k+'" aria-pressed="'+(k===kind)+'">'+(k==="all"?t("all"):K[k])+"</button>";}).join("")+'</div><ol class="log">'+list.map(function(n){
    return '<li id="u-'+esc(n.id)+'"'+(n.id===focus?' class="focus"':"")+'><p class="lm"><time datetime="'+esc(n.date)+'">'+esc(n.date.replace(/-/g,"."))+'</time><span class="tag">'+esc(K[n.kind]||n.kind)+'</span></p><h2>'+esc(n.title[lang]||n.title.ja)+"</h2>"+
      ((n.summary&&(n.summary[lang]||n.summary.ja))?'<div class="sum">'+esc(n.summary[lang]||n.summary.ja)+"</div>":"")+
      ((n.links||[]).some(hasChap)?'<p class="rel"><span>'+t("related")+"</span>"+n.links.filter(hasChap).map(function(l){return '<a href="'+esc(l)+'">'+esc(linkLabel(l))+"</a>";}).join("")+"</p>":"")+"</li>";}).join("")+"</ol></div>";}
function notFound(){return head(lang==="ja"?"ページが見つかりません":"Page not found",lang==="ja"?"上のメニューか検索から探してください。":"Try the menu or search above.",[[t("home"),"#/"],[lang==="ja"?"見つかりません":"Not found"]]);}

/* ロゴ(描いたもの)をヘッダーとタブのアイコンに */
(function(){document.querySelectorAll(".logo-slot").forEach(function(a){a.outerHTML=RMIcons.logo;});var f=document.querySelector('link[rel=icon]');if(f)f.href="data:image/svg+xml,"+encodeURIComponent(RMIcons.logo.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));})();
/* ---------- 切り替え ---------- */
var lastRoute="";
function route(){var h=location.hash||"#/",m,html,target=null,title=t("home"),q="";
  V=RMStore.view(lang,PREVIEW);
  if(h.indexOf("#/#")===0){target=h.slice(3);h="#/";}
  if((m=h.match(/^#\/c\/(\d\d)(?:\/([\w-]+))?/))){html=chapterPage(m[1]);target=m[2]||null;var c=chap(m[1]);if(c)title=c.title;}
  else if((m=h.match(/^#\/r\/([\w-]+)/))){var id=m[1],found=null;V.chapters.forEach(function(c){c.groups.forEach(function(g){g.rules.forEach(function(r){if(r.id===id)found=c;});});});
    if(found){html=chapterPage(found.id);target=id;title=found.title;}else html=notFound();}
  else if((m=h.match(/^#\/search(?:\?q=(.*))?/))){q=decodeURIComponent(m[1]||"");html=searchPage(q);title=t("search");if(document.activeElement!==qIn)qIn.value=q;}
  else if((m=h.match(/^#\/updates(?:\/([\w-]+))?/))){html=updatesPage(m[1]);title=t("updates");target=m[1]?"u-"+m[1]:null;}
  else if(/^#\/rules/.test(h)){html=rulesPage();title=t("chapters");}
  else html=home();
  drawNav();main.innerHTML=html;slides();document.querySelectorAll("#gnav a").forEach(function(a){if(a.getAttribute("href")===h.replace(/^(#\/updates).*/,"$1").replace(/^(#\/c\/\d\d).*/,"$1"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  if(!/^#\/search/.test(h)){menu(false);if(document.activeElement!==qIn)qIn.value="";}
  drawFoot();document.title=(title===t("home")?"":title+" | ")+"RM サーバールール";
  var key=h.replace(/\/(sec-[\w-]+|RM-[\w-]+)$/,"");
  if(target){var el=document.getElementById(target);if(el){el.scrollIntoView({block:"start"});if(/^RM-/.test(target)){el.classList.add("hit-on");}}}
  else if(key!==lastRoute&&!/^#\/search/.test(h))window.scrollTo(0,0);
  if(key!==lastRoute&&!/^#\/search/.test(h))main.focus({preventScroll:true});
  lastRoute=key;}
function menu(on){document.body.classList.toggle("open",on);$("menu").setAttribute("aria-expanded",on?"true":"false");$("menu").textContent=t(on?"close":"menu");}
$("menu").addEventListener("click",function(){menu(!document.body.classList.contains("open"));});
function drawNav(){$("gnav").innerHTML=t("navs").map(function(x,i){return !hasChap(x[1])?"":'<a'+(i>2?' class="nb"':"")+' href="'+x[1]+'">'+x[0]+"</a>";}).join("");$("offline-bar").textContent=t("offline");$("offline-bar").hidden=!RMStore.isOffline();}
function drawFoot(){$("foot-nav").innerHTML=V.chapters.map(function(c){return '<a href="#/c/'+c.id+'">'+esc(c.title)+"</a>";}).join("");$("foot-nav").setAttribute("aria-label",t("chapters"));$("foot-dc").hidden=!V.site.discord;$("foot-dc").href=V.site.discord||"#";$("foot-dc").textContent=t("discord");}
function setLang(l){lang=RMStore.lang(l);document.documentElement.lang=lang;$("lang").textContent=lang==="ja"?"English":"日本語";$("lang").lang=lang==="ja"?"en":"ja";
  qIn.placeholder=t("searchShort");$("search-label").textContent=t("search");$("foot-note").textContent=t("foot");$("foot-admin").textContent=t("admin");
  $("skip").textContent=lang==="ja"?"本文へ移動":"Skip to content";$("preview-bar").textContent=t("preview");$("zoom-close").textContent=t("zoom");route();}
$("lang").addEventListener("click",function(){setLang(lang==="ja"?"en":"ja");});
var qt;qIn.addEventListener("input",function(){clearTimeout(qt);qt=setTimeout(function(){var v=qIn.value.trim(),u="#/search"+(v?"?q="+encodeURIComponent(v):"");
  if(/^#\/search/.test(location.hash))history.replaceState(null,"",u);else history.pushState(null,"",u);route();},200);});
qIn.addEventListener("keydown",function(e){if(e.key==="Enter"){clearTimeout(qt);var v=qIn.value.trim();location.hash="#/search"+(v?"?q="+encodeURIComponent(v):"");menu(false);qIn.blur();}});
main.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
  if(b.dataset.nmt){b.disabled=true;var st=$("nmt-st"),d=RMStore.load(),list=RMStore.enMissing(d,true).need,left=0;st.textContent="Loading… 0%";
    RMNmt.load(function(p){st.textContent="Loading… "+p+"%";}).then(function(){return list.reduce(function(p,ja,i){return p.then(function(){st.textContent="Translating "+(i+1)+" / "+list.length;return RMNmt.text(ja);}).then(function(r){if(r.bad)left++;else RMStore.addLocal(ja,r.e);});},Promise.resolve());})
      .then(function(){var y=window.scrollY;route();window.scrollTo(0,y);var x=$("nmt-st");if(x){x.textContent="Some rules could not be translated reliably, so they stay in Japanese.";x.previousSibling.hidden=true;}},function(){b.disabled=false;st.textContent="Translation is not available in this browser.";});return;}
  if(b.dataset.copy){var url=location.href.split("#")[0]+"#/r/"+b.dataset.copy;
    (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(function(){toast(t("copied")+": "+b.dataset.copy);},function(){toast(t("copyFail"));});}
  else if(b.dataset.slide)showSlide(Number(b.dataset.slide),true);
  else if(b.dataset.play)playSlides(b.dataset.play==="on");
  else if(b.dataset.src){$("zoom-img").src=b.dataset.src;$("zoom-img").alt=b.dataset.cap;$("zoom-cap").textContent=b.dataset.cap;$("zoom").showModal();}
  else if(b.dataset.kind){main.innerHTML=updatesPage(null,b.dataset.kind);var x=main.querySelector('[data-kind="'+b.dataset.kind+'"]');if(x)x.focus();}});
main.addEventListener("change",function(e){if(e.target.id==="pick")location.hash="#/c/"+e.target.value;});
$("zoom").addEventListener("click",function(e){if(e.target===this)this.close();});
window.addEventListener("hashchange",route);
window.addEventListener("popstate",route);
/* 管理画面や Discord から公開されたら、開いているページも自動で書き換わる */
RMStore.ready.then(function(){
  RMStore.watch(function(){var y=window.scrollY;route();window.scrollTo(0,y);});
  if(PREVIEW&&RMStore.isAdmin())$("preview-bar").hidden=false;
  setLang(lang);});
})();
