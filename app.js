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
 ja:{discord:"Discordに参加する",sideL:"RM サーバールール",sideR:function(c,n){return "全"+c+"章 "+n+"項目";},say:["ルールは","。","最後に変わったのは","次のシマトリは"],sayCnt:function(c,n){return "全"+c+"章、"+n+"項目";},asList:"見出しまで一覧で見る",
  groups:[["all","みんなが読むルール"],["crime","犯罪とギャングのルール"],["job","仕事ごとのルール"],["other","そのほかのルール"]],jaOnly:"",offline:"最新の内容を読み込めませんでした。前に読み込んだ内容を表示しています。",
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
 en:{discord:"Join our Discord",sideL:"RM Server Rules",sideR:function(c,n){return c+" chapters, "+n+" rules";},say:["The book has ",".","Last changed on ","The next Territory War is "],sayCnt:function(c,n){return c+" chapters and "+n+" rules";},asList:"See every heading",
  groups:[["all","For everyone"],["crime","Crime and gangs"],["job","Rules by job"],["other","Other rules"]],jaOnly:"This chapter was translated automatically. If anything is unclear, the Japanese text decides.",offline:"Could not load the latest version. Showing an earlier copy.",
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

/* 章ごとの写真。images/gta/ の同じ名前のファイルを入れ替えると変わる。あとから足した章は NEXT を順に使う */
var PHOTO={"01":"01","02":"02","03":"03","04":"04","05":"05","06":"06","07":"07","08":"08","09":"09","10":"10","11":"11","12":"12"},NEXT=["01","07","12"];
function photo(id){return "images/gta/"+(PHOTO[id]||NEXT[Number(id)%NEXT.length])+".jpg";}
var CALM=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
function total(){return V.chapters.reduce(function(n,c){return n+ruleCount(c);},0);}
function num(i){return (i<9?"0":"")+(i+1);}
function head(title,lead,items,o){o=o||{};return '<header class="chead'+(o.img?" hasimg":"")+'"><div class="in"><div class="ctx">'+crumbs(items)+(o.no?'<p class="cno" aria-hidden="true">'+o.no+"</p>":"")+"<h1>"+title+"</h1>"+(o.en?'<p class="cen" lang="en">'+o.en+"</p>":"")+(o.sub?'<p class="csub">'+o.sub+"</p>":"")+'<p class="clead"'+(o.live?' role="status"':"")+">"+lead+"</p>"+(o.more||"")+"</div>"+(o.img?'<div class="cimg"><img src="'+o.img+'" alt=""></div>':"")+"</div></header>";}
/* 章をまとまりに分ける(分け方は管理画面で章ごとに選ぶ) */
function chapterGroups(){return t("groups").map(function(g){return [g[1],V.chapters.filter(function(c){return c.cat===g[0];})];}).filter(function(g){return g[1].length;});}
/* 章への行き先のうち、その章がサイトにあるものだけ残す */
function hasChap(h){var m=/^#\/c\/(\d\d)/.exec(h);return !m||!!chap(m[1]);}
/* 1文字ずつ動かす文字。読み上げには元の文をそのまま渡す */
function chars(s,cls){var n=0;return '<span class="sr-only">'+esc(s)+'</span><span aria-hidden="true" class="'+cls+'">'+s.split("\n").map(function(l){return l.split(/(?<=[、。])|( )/).filter(Boolean).map(function(w){return w===" "?" ":'<span class="wd">'+Array.from(w).map(function(c){return '<i style="--i:'+(n++)+'">'+esc(c)+"</i>";}).join("")+"</span>";}).join("");}).join("<br>")+"</span>";}
/* 章の英語名(大きな欧文に使う)。英語名が無い章は日本語のまま */
function enNames(){var m={};if(lang==="en")V.chapters.forEach(function(c){m[c.id]=c.title;});else RMStore.view("en",PREVIEW).chapters.forEach(function(c){m[c.id]=c.title;});RMStore.view(lang,PREVIEW);return m;}
/* Discord の招待(行き先は管理画面の「トップの文章」で変える。空なら出さない) */
function dcBtn(cls){return V.site.discord?sticker(V.site.discord,t("discord"),cls).replace("<a ",'<a target="_blank" rel="noopener" '):"";}
function sticker(href,text,cls){return '<a class="stk '+(cls||"")+'" href="'+esc(href)+'"><span>'+esc(text)+'</span><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M13 20h14M21 14l6 6-6 6"/></svg></a>';}
function home(){var s=V.site,up=twUpcoming()[0],n=V.news[0],K=lang==="ja"?RMStore.KINDS:RMStore.KINDS_EN,EN=enNames(),C=V.chapters;
  var must=hasChap(s.mustHref)?sticker(s.mustHref,s.mustText,"pink"):"";
  function big(w,k){return Array.from(w).map(function(c,i){return '<i style="--i:'+(k+i)+'">'+c+"</i>";}).join("");}
  var h='<section class="hero"><p class="big" aria-hidden="true" lang="en"><span>'+big("PLAY",0)+"</span><span>"+big("BY",4)+'<em>the</em></span><span>'+big("RULES",9)+'</span></p><div class="alt" aria-hidden="true">'+C.slice(0,3).map(function(c){return '<img src="'+photo(c.id)+'" alt="">';}).join("")+'</div><canvas class="rib" aria-hidden="true"></canvas><p class="vl" aria-hidden="true">'+t("sideL")+'</p><p class="vl r" aria-hidden="true">'+t("sideR")(C.length,total())+"</p>"+must+"</section>";
  h+='<section class="concept"><div class="in"><h1>'+chars(s.h1,"wr")+'</h1><p class="lead">'+chars(s.lead,"wr")+'</p><ul class="say">'+
    '<li>'+t("say")[0]+'<a class="blue" href="#/rules">'+t("sayCnt")(C.length,total())+"</a>"+t("say")[1]+"</li>"+
    (n?"<li>"+t("say")[2]+'<a class="pinkt" href="#/updates">'+esc(md(n.date))+"</a>"+t("say")[1]+"</li>":"")+
    (up&&chap("07")?"<li>"+t("say")[3]+'<a class="grn" href="#/c/07/sec-07-02">'+esc(twWhen(up))+"</a>"+t("say")[1]+"</li>":"")+"</ul>"+dcBtn("bl")+"</div></section>";
  var mq="<span>RULES</span> <em>for</em> <b>everyone</b> ";
  h+='<div class="mq" aria-hidden="true"><p lang="en">'+mq+mq+mq+mq+"</p></div>";
  h+='<section class="reel" data-dark aria-labelledby="h-cat" style="--n:'+C.length+'"><div class="pin"><div class="rhd"><h2 id="h-cat">'+t("chapters")+'</h2><a href="#/rules">'+t("asList")+'</a></div><canvas aria-hidden="true"></canvas><ol>'+C.map(function(c,i){var e=EN[c.id]||c.title;
    return '<li><a href="#/c/'+c.id+'"><span class="rbig'+(e.length>22?" s":e.length>12?" m":"")+(/^[\x00-\x7f]+$/.test(e)?"":" j")+'"'+(lang==="ja"?' aria-hidden="true" lang="en"':"")+">"+e.split(" ").map(function(w){return "<span>"+esc(w)+"</span>";}).join(" ")+'</span><img src="'+photo(c.id)+'" alt="" loading="lazy"><span class="rpill"><b>'+esc(lang==="ja"?c.title:ruleCount(c)+" "+t("unit"))+"</b></span><small>"+esc(c.desc||c.subtitle||"")+"</small></a></li>";}).join("")+
    '</ol><div class="ruler" role="group" aria-label="'+t("pick")+'">'+C.map(function(c,i){return '<button type="button" data-go="'+i+'" aria-label="'+esc(c.title)+'">'+num(i)+"</button>";}).join("")+"</div></div></section>";
  h+='<section class="ways" aria-labelledby="h-way"><div class="in"><h2 class="ttl" id="h-way">'+t("scenes")+"</h2><p>"+t("scenesLead")+"</p><ul>"+
    t("scenesList").filter(function(x){return hasChap(x[1]);}).map(function(x){return '<li><a href="'+x[1]+'">'+RMIcons.icon(x[1].slice(4,6))+"<b>"+esc(x[0])+"</b><small>"+esc(linkLabel(x[1]))+"</small></a></li>";}).join("")+"</ul></div></section>";
  h+='<section class="fresh" aria-labelledby="h-new"><div class="in"><h2 class="ttl" id="h-new">'+t("news")+'</h2><ul>'+
    V.news.slice(0,4).map(function(x){return '<li><a href="#/updates/'+esc(x.id)+'"><time datetime="'+esc(x.date)+'">'+esc(x.date.slice(5).replace("-","."))+'</time><div><i class="tag">'+esc(K[x.kind]||x.kind)+"</i><b>"+esc(x.title[lang]||x.title.ja)+"</b></div></a></li>";}).join("")+"</ul>"+sticker("#/updates",t("allNews"),"ink")+"</div></section>";
  h+='<section class="end"><div class="in"><h2>'+esc(t("endTitle"))+"</h2><p>"+t("endLead")+"</p><div>"+(chap("01")?sticker("#/c/01",t("read")(chap("01").title),"ink"):"")+sticker("#/rules",t("chapters"),"white")+dcBtn("bl")+"</div></div></section>";
  return h;}

/* ---------- トップの動き ---------- */
var stop=null;
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function motion(){if(stop){stop();stop=null;}
  var hero=main.querySelector(".hero");if(!hero)return;
  var reel=main.querySelector(".reel"),lis=reel.querySelectorAll("li"),btns=reel.querySelectorAll("[data-go]"),N=V.chapters.length,urls=V.chapters.map(function(c){return photo(c.id);});
  var hc=hero.querySelector("canvas"),rc=reel.querySelector("canvas"),wr=main.querySelectorAll(".wr"),mq=main.querySelector(".mq p"),letters=hero.querySelectorAll(".big i"),raf=0,alive=true,now=-1,spin=.35,last=0,px=-1e4,py=0;
  function flat(){reel.classList.add("flat");}
  var A=window.RMRibbon&&RMRibbon(hc,urls,check),B=CALM?null:window.RMRibbon&&RMRibbon(rc,urls,check);
  function check(n){if(n===-1){hero.classList.add("nogl");flat();hc.style.display=rc.style.display="none";}else if(CALM)drawHero(0);}
  if(!A)hero.classList.add("nogl");if(!B)flat();
  function drawHero(dt){if(!A)return;var w=hc.clientWidth,H=hero.clientHeight,over=hc.clientHeight-H,small=w<700,h=small?Math.min(w*.56,H*.33):Math.min(w*.225,H*.42),gap=small?10:18,sum=0,seq=[],i;
    var turns=Math.max(1,Math.ceil(9/N));for(i=0;i<N*turns;i++){seq.push(i%N);sum+=h*A.ratio(i%N)+gap;}
    var R=sum/(Math.PI*2),y=window.scrollY/H;spin+=dt*.00005;var a=-spin-y*.9,list=[];
    seq.forEach(function(k){var ww=h*A.ratio(k)+gap;list.push({n:k,a:a+ww/2/R,h:h});a+=ww/R;});
    A.draw(list,{x:0,y:over/2-H*(small?.15:.345)+y*H*.1,R:R,pitch:.13,roll:(small?.2:.19)-y*.35,D:w*1.5,fade:1});}
  function drawReel(p){if(!B)return;var w=rc.clientWidth,H=rc.clientHeight,small=w<700,h=small?Math.min(w*.5,H*.32):Math.min(w*.25,H*.46),R=w*(small?1.1:.82),st=(h*16/9*(small?1.12:1.16))/R,list=[],i;
    for(i=Math.max(0,Math.floor(p-2));i<=Math.min(N-1,Math.ceil(p+2));i++)if(Math.abs(i-p)*st<1.5)list.push({n:i,a:(i-p)*st,h:h});
    B.draw(list,{y:-H*(small?0:.03),R:R,D:w*1.3,fade:.6});}
  function tick(ts){raf=0;if(!alive)return;var dt=last?Math.min(ts-last,50):16;last=ts;var vh=window.innerHeight,r=hero.getBoundingClientRect(),run=false;
    if(r.bottom>-vh*.3&&!CALM){drawHero(dt);run=true;
      if(px>-1e3)letters.forEach(function(e){var q=e.getBoundingClientRect(),d=Math.hypot(q.left+q.width/2-px,q.top+q.height/2-py);e.style.fontVariationSettings='"wght" '+Math.round(900-650*Math.exp(-d*d/26000));});}
    wr.forEach(function(e){var q=e.getBoundingClientRect(),is=e._i||(e._i=e.querySelectorAll("i")),k=CALM?1:clamp((vh*.92-q.top)/(vh*.35+q.height),0,1),m=Math.round(k*is.length);if(e._m!==m){e._m=m;is.forEach(function(c,i){c.classList.toggle("on",i<m);});}});
    if(mq&&!CALM){var qm=mq.parentNode.getBoundingClientRect();if(qm.bottom>0&&qm.top<vh)mq.style.transform="translateX("+(-(vh-qm.top)*.6).toFixed(1)+"px)";}
    var rr=reel.getBoundingClientRect();
    if(B&&!reel.classList.contains("flat")&&rr.top<vh&&rr.bottom>0){var len=reel.offsetHeight-vh,q=clamp(-rr.top/len,0,1)*(N-1),b=Math.floor(q),f=q-b;f=clamp((f-.2)/.6,0,1);f=f*f*(3-2*f);drawReel(b+f);show(Math.round(b+f));run=true;}
    if(run)raf=requestAnimationFrame(tick);else last=0;}
  function show(i){if(i===now)return;now=i;lis.forEach(function(l,k){l.classList.toggle("on",k===i);});btns.forEach(function(b,k){b.setAttribute("aria-pressed",k===i?"true":"false");});}
  function kick(){if(!raf&&alive&&!document.hidden)raf=requestAnimationFrame(tick);}
  function move(e){if(e.pointerType==="mouse"){px=e.clientX;py=e.clientY;}}
  if(CALM)drawHero(0);if(!reel.classList.contains("flat"))show(0);
  window.addEventListener("scroll",kick,{passive:true});window.addEventListener("resize",kick);document.addEventListener("visibilitychange",kick);hero.addEventListener("pointermove",move);kick();
  stop=function(){alive=false;cancelAnimationFrame(raf);window.removeEventListener("scroll",kick);window.removeEventListener("resize",kick);document.removeEventListener("visibilitychange",kick);if(A)A.kill();if(B)B.kill();};
  stop.go=function(i){var top=reel.getBoundingClientRect().top+window.scrollY,len=reel.offsetHeight-window.innerHeight;window.scrollTo({top:top+len*i/Math.max(1,N-1),behavior:"smooth"});};}
/* 暗い面の上ではヘッダーのロゴを白くする */
var lastY=0;
function headTone(){var sy=window.scrollY,k=document.body.classList;if(Math.abs(sy-lastY)>6){k.toggle("down",sy>lastY&&sy>160&&!k.contains("searching"));lastY=sy;}var y=40,d=false;document.querySelectorAll("[data-dark]").forEach(function(e){var r=e.getBoundingClientRect();if(r.top<=y&&r.bottom>y)d=true;});document.body.classList.toggle("ondark",d);document.body.classList.toggle("moved",window.scrollY>40);}
window.addEventListener("scroll",headTone,{passive:true});
function rulesPage(){return head(t("chapters"),t("rulesLead")(V.chapters.length,total()),[[t("home"),"#/"],[t("chapters")]])+'<div class="in clist">'+V.chapters.map(function(c,i){
  return '<section><h2><a href="#/c/'+c.id+'"><span class="cn" aria-hidden="true">'+num(i)+"</span>"+esc(c.title)+"</a></h2><p>"+esc(c.desc||c.subtitle||"")+"</p><ul>"+c.groups.map(function(g){return '<li><a href="#/c/'+c.id+"/"+esc(g.sectionKey)+'">'+esc(g.title)+"</a></li>";}).join("")+"</ul></section>";}).join("")+"</div>";}

function enOf(id){var e=enNames()[id]||"";return /[\u3040-\u9fff]/.test(e)?"":esc(e);}
function chapterPage(id){var c=chap(id);if(!c)return notFound();var i=V.chapters.indexOf(c),pv=V.chapters[i-1],nx=V.chapters[i+1];
  var pick='<label class="pick"><span>'+t("pick")+'</span><select id="pick">'+V.chapters.map(function(x){return '<option value="'+x.id+'"'+(x.id===id?" selected":"")+">"+esc(x.title)+"</option>";}).join("")+"</select></label>";
  var toc='<nav class="toc" aria-label="'+t("inThis")+'">'+c.groups.map(function(g){return '<a href="#/c/'+id+"/"+esc(g.sectionKey)+'">'+esc(g.title)+"<span>"+g.rules.length+"</span></a>";}).join("")+"</nav>";
  var body=c.groups.map(function(g){var inner=isCount(g)?countTable(g):isFine(g)?fineTable(g):'<ol class="rules">'+g.rules.map(function(r){return ruleLi(r);}).join("")+"</ol>";
    if(id==="07"&&g.sectionKey==="sec-07-02"&&V.territory.length)inner=twBlock()+inner;
    return '<section class="grp" id="'+esc(g.sectionKey)+'" aria-labelledby="h-'+esc(g.sectionKey)+'"><h2 id="h-'+esc(g.sectionKey)+'">'+esc(g.title)+"</h2>"+inner+"</section>";}).join("");
  var nav='<nav class="pn" aria-label="'+t("prev")+" / "+t("next")+'">'+(pv?'<a href="#/c/'+pv.id+'"><small>'+t("prev")+"</small>"+esc(pv.title)+"</a>":"<span></span>")+(nx?'<a class="next" href="#/c/'+nx.id+'"><small>'+t("next")+"</small>"+esc(nx.title)+"</a>":"")+"</nav>";
  return head(esc(c.title),esc(c.desc||"")+t("cnt")(ruleCount(c)),[[t("home"),"#/"],[t("chapters"),"#/rules"],[c.title]],{img:photo(id),sub:esc((c.subtitle||"").replace(/\s*[｜|]\s*/g," ｜ ").trim()),no:num(i),en:lang==="ja"?enOf(id):"",more:pick})+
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
  document.body.classList.toggle("searching",/^#\/search/.test(h));
  drawNav();main.innerHTML=html;motion();headTone();document.querySelectorAll("#gnav a").forEach(function(a){if(a.getAttribute("href")===h.replace(/^(#\/updates).*/,"$1").replace(/^(#\/c\/\d\d).*/,"$1"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  menu(false);if(!/^#\/search/.test(h)){if(document.activeElement!==qIn)qIn.value="";}
  drawFoot();document.title=(title===t("home")?"":title+" | ")+"RM サーバールール";
  var key=h.replace(/\/(sec-[\w-]+|RM-[\w-]+)$/,"");
  if(target){var el=document.getElementById(target);if(el){el.scrollIntoView({block:"start"});if(/^RM-/.test(target)){el.classList.add("hit-on");}}}
  else if(key!==lastRoute&&!/^#\/search/.test(h))window.scrollTo(0,0);
  if(key!==lastRoute&&!/^#\/search/.test(h))main.focus({preventScroll:true});
  lastRoute=key;}
function menu(on){var was=document.body.classList.contains("open");if(on===was)return;document.body.classList.toggle("open",on);$("menu").setAttribute("aria-expanded",on?"true":"false");$("menu-t").textContent=t(on?"close":"menu");
  $("mpanel").inert=!on;$("page").inert=on;$("mpanel").scrollTop=0;document.documentElement.style.setProperty("--mh",Math.min($("mpanel").scrollHeight,window.innerHeight)+"px");}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.body.classList.contains("open")){menu(false);$("menu").focus();}});
$("gnav").parentNode.addEventListener("click",function(e){if(e.target.closest("a"))menu(false);});
$("sbtn").addEventListener("click",function(){setTimeout(function(){qIn.focus();},60);});
$("menu").addEventListener("click",function(){menu(!document.body.classList.contains("open"));});
function drawNav(){$("gnav").innerHTML=t("navs").map(function(x){return !hasChap(x[1])?"":'<a href="'+x[1]+'">'+x[0]+"</a>";}).join("")+(V.site.discord?'<a href="'+esc(V.site.discord)+'" target="_blank" rel="noopener">'+t("discord")+"</a>":"");$("menu-t").textContent=t(document.body.classList.contains("open")?"close":"menu");
  $("menu-chap").innerHTML=V.chapters.map(function(c,i){return '<a href="#/c/'+c.id+'"><span aria-hidden="true">'+num(i)+"</span>"+esc(c.title)+"</a>";}).join("");$("menu-chap").setAttribute("aria-label",t("chapters"));
  $("offline-bar").textContent=t("offline");$("offline-bar").hidden=!RMStore.isOffline();}
function drawFoot(){$("foot-nav").innerHTML=V.chapters.map(function(c){return '<a href="#/c/'+c.id+'">'+esc(c.title)+"</a>";}).join("");$("foot-nav").setAttribute("aria-label",t("chapters"));$("foot-dc").hidden=!V.site.discord;$("foot-dc").href=V.site.discord||"#";$("foot-dc").textContent=t("discord");}
function setLang(l){lang=RMStore.lang(l);document.documentElement.lang=lang;$("lang").textContent=lang==="ja"?"English":"日本語";$("lang").lang=lang==="ja"?"en":"ja";
  qIn.placeholder=t("searchShort");$("search-label").textContent=t("search");$("sbtn").setAttribute("aria-label",t("search"));$("foot-note").textContent=t("foot");$("foot-admin").textContent=t("admin");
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
  else if(b.dataset.go){if(stop)stop.go(Number(b.dataset.go));}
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
