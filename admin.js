/* 管理画面(試作品)。管理者のログイン後だけ編集画面が出る */
(function(){"use strict";
var $=function(id){return document.getElementById(id);};
var KINDS=RMStore.KINDS,clone=RMStore.clone;
var st=$("status"),stTimer;
function say(msg){clearTimeout(stTimer);st.textContent=msg;stTimer=setTimeout(function(){st.textContent="";},6000);}
function el(tag,props,kids){var e=document.createElement(tag);Object.keys(props||{}).forEach(function(k){if(k==="text")e.textContent=props[k];else if(k in e)e[k]=props[k];else e.setAttribute(k,props[k]);});(kids||[]).forEach(function(c){if(c)e.appendChild(c);});return e;}
function armed(btn,label,run){ // 2回押して実行する(まちがい防止)
  var t;btn.addEventListener("click",function(){if(btn.classList.contains("armed")){clearTimeout(t);btn.classList.remove("armed");btn.textContent=btn.dataset.l;run();}else{btn.dataset.l=btn.textContent;btn.classList.add("armed");btn.textContent=label;t=setTimeout(function(){btn.classList.remove("armed");btn.textContent=btn.dataset.l;},4000);}});}
function chapterOf(d,id){for(var i=0;i<d.chapters.length;i++)if(d.chapters[i].id===id)return d.chapters[i];return null;}
function guard(){if(!RMStore.isAdmin()){show();return false;}return true;}

/* ---------- 公開前の確認画面 ---------- */
var cf=$("confirm"),frame=$("cf-frame"),cfState=null;
function setPressed(a,b,first){a.setAttribute("aria-pressed",first?"true":"false");b.setAttribute("aria-pressed",first?"false":"true");}
function cfShow(v){frame.src=v==="top"?cfState.top:v==="before"?cfState.before:cfState.after;["after","before","top"].forEach(function(k){$("cf-"+k).setAttribute("aria-pressed",k===v?"true":"false");});}
function openConfirm(o){RMStore.flush().then(function(){openConfirmNow(o);});}
function openConfirmNow(o){cfState=o;$("cf-title").textContent=o.title;$("cf-top").hidden=!o.top;$("cf-before").hidden=!o.before;$("cf-ok").hidden=!o.ok;if(o.ok)$("cf-ok").textContent=o.ok;
  $("cf-cancel").textContent=o.ok?"編集に戻る":"閉じる";document.querySelector(".ov-body").classList.remove("sp");setPressed($("cf-pc"),$("cf-sp"),true);
  cf.hidden=false;document.body.classList.add("noscroll");crumbs();cfShow("after");$("cf-title").focus();}
function closeConfirm(){cf.hidden=true;document.body.classList.remove("noscroll");frame.src="about:blank";var c=cfState&&cfState.onCancel;cfState=null;crumbs();if(c)c();}
$("cf-after").addEventListener("click",function(){cfShow("after");});$("cf-before").addEventListener("click",function(){cfShow("before");});$("cf-top").addEventListener("click",function(){cfShow("top");});
$("cf-pc").addEventListener("click",function(){document.querySelector(".ov-body").classList.remove("sp");setPressed($("cf-pc"),$("cf-sp"),true);});
$("cf-sp").addEventListener("click",function(){document.querySelector(".ov-body").classList.add("sp");setPressed($("cf-pc"),$("cf-sp"),false);});
$("cf-cancel").addEventListener("click",closeConfirm);
$("cf-ok").addEventListener("click",function(){if(!guard())return;var f=cfState.onOk;cf.hidden=true;document.body.classList.remove("noscroll");frame.src="about:blank";cfState=null;crumbs();if(f)f();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!cf.hidden)closeConfirm();});

/* ---------- 手順を1つ戻す/進める ---------- */
function Hist(get,set){var s=[],i=-1,t=null,h={
  reset:function(){clearTimeout(t);s=[JSON.stringify(get())];i=0;stepUi();},
  commit:function(){clearTimeout(t);var v=JSON.stringify(get());if(!s.length){s=[v];i=0;}else if(v!==s[i]){s=s.slice(0,i+1);s.push(v);if(s.length>100)s.shift();i=s.length-1;}stepUi();},
  record:function(){clearTimeout(t);t=setTimeout(h.commit,500);},
  undo:function(){h.commit();if(i>0){i--;set(JSON.parse(s[i]));stepUi();return true;}return false;},
  redo:function(){h.commit();if(i<s.length-1){i++;set(JSON.parse(s[i]));stepUi();return true;}return false;},
  info:function(){return {u:i>0,r:i<s.length-1,n:i+1,m:s.length};}};return h;}
var histNews,histPage,histTop,histTw;
function curTab(){var b=document.querySelector(".tabs button[aria-pressed=true]");return b?b.dataset.tab:"news";}
function activeHist(){var t=curTab();return t==="news"?histNews:t==="top"?histTop:t==="tw"?histTw:(t==="pages"&&cur)?histPage:null;}
function stepUi(){var h=activeHist(),bar=$("stepbar");bar.hidden=!h;if(!h)return;var c=h.info();$("st-undo").disabled=!c.u;$("st-redo").disabled=!c.r;$("st-count").textContent="手順 "+c.n+" / "+c.m;}
$("st-undo").addEventListener("click",function(){var h=activeHist();if(h&&h.undo())say("1つ戻しました。");});
$("st-redo").addEventListener("click",function(){var h=activeHist();if(h&&h.redo())say("1つ進めました。");});
document.addEventListener("keydown",function(e){if(!cf.hidden||!(e.ctrlKey||e.metaKey))return;var k=e.key.toLowerCase();if(k!=="z"&&k!=="y")return;
  if(!e.target.closest||!e.target.closest(".panel"))return;var h=activeHist();if(!h)return;e.preventDefault();
  var redo=k==="y"||e.shiftKey;if(redo?h.redo():h.undo())say(redo?"1つ進めました。":"1つ戻しました。");});

/* ---------- パンくずリスト ---------- */
var TAB_LABEL={news:"お知らせ",pages:"ルールの章",tw:"シマトリ",top:"トップの文章",backup:"バックアップ"};
function crumbItems(){var items=[{t:"トップ",href:"index.html"}];
  if(!RMStore.isAdmin()){items.push({t:"管理者ログイン"});return items;}
  var tab=curTab(),over=!cf.hidden,inPage=tab==="pages"&&cur;
  items.push({t:"管理画面",act:"home"});items.push({t:TAB_LABEL[tab],act:(inPage||over)?"tab":null});
  if(inPage)items.push({t:cur+" "+(($("c-title").value||"").trim()||"(題名なし)"),act:over?"page":null});
  if(over)items.push({t:"公開前の確認"});return items;}
function drawCrumb(ol,items,inOverlay){ol.textContent="";items.forEach(function(it,i){var li=el("li"),last=i===items.length-1;
  if(!last&&(it.href||it.act)){var a=el("a",{text:it.t,href:it.href||"#"});if(it.act)a.addEventListener("click",function(e){e.preventDefault();crumbGo(it.act);});if(it.href&&inOverlay)a.target="_blank";li.appendChild(a);}
  else{li.textContent=it.t;if(last)li.setAttribute("aria-current","page");}ol.appendChild(li);});}
function crumbs(){var it=crumbItems();drawCrumb($("admin-crumb"),it,false);drawCrumb($("cf-crumb"),it,true);}
function selectTab(t){var b=document.querySelector('.tabs button[data-tab="'+t+'"]');if(b)b.click();}
function closePage(){if(cur){flushDraft();cur=null;$("editor-wrap").hidden=true;buildPick();stepUi();}}
function crumbGo(act){if(!cf.hidden)closeConfirm();if(act==="home")selectTab("news");else if(act==="tab"&&curTab()==="pages")closePage();crumbs();window.scrollTo(0,0);}
function showPublished(msg,url){engSoon();$("pub-msg").textContent=msg;$("pub-link").href=url;$("published").hidden=false;closePage();selectTab("news");crumbs();window.scrollTo(0,0);}
$("pub-close").addEventListener("click",function(){$("published").hidden=true;});

/* ---------- ログインとタブ ---------- */
function show(){var a=RMStore.isAdmin();if(!a)$("published").hidden=true;$("login").hidden=a;$("app").hidden=!a;$("logout").hidden=!a;if(a)buildAll();else $("pw").focus();crumbs();}
$("login-form").addEventListener("submit",function(e){e.preventDefault();var b=e.target.querySelector("button");b.disabled=true;
  RMStore.login($("pw").value).then(function(r){b.disabled=false;if(r.ok){$("login-err").hidden=true;$("pw").value="";show();}else{$("login-err").textContent=r.error;$("login-err").hidden=false;$("pw").select();}},
    function(){b.disabled=false;$("login-err").textContent="サーバーにつながりませんでした。少し待ってからやり直してください。";$("login-err").hidden=false;});});
$("logout").addEventListener("click",function(){closePage();if(twT)twSaveDraft();RMStore.logout().then(show);});
/* サーバーへの保存の様子 */
window.addEventListener("rm:sync",function(e){var s=e.detail.state,box=$("sync");if(!box)return;box.dataset.state=s;
  box.textContent=s==="saving"?"サーバーに保存しています…":s==="saved"?"サーバーに保存しました。":e.detail.msg;
  if(s==="error"||s==="conflict")say(e.detail.msg);if(s==="error"&&!RMStore.isAdmin())show();});
[].forEach.call(document.querySelectorAll(".tabs button"),function(b){b.addEventListener("click",function(){
  [].forEach.call(document.querySelectorAll(".tabs button"),function(x){x.setAttribute("aria-pressed",x===b?"true":"false");$("tab-"+x.dataset.tab).hidden=x!==b;});st.textContent="";stepUi();crumbs();});});
function linkOptions(sel,val,withNone){var d=RMStore.load();sel.textContent="";if(withNone)sel.appendChild(el("option",{value:"",text:"リンクなし"}));
  sel.appendChild(el("option",{value:"#/",text:"トップ"}));sel.appendChild(el("option",{value:"#/updates",text:"更新履歴"}));
  d.chapters.forEach(function(c){if(c.off)return;var p=c.pub;sel.appendChild(el("option",{value:"#/c/"+c.id,text:c.id+" "+p.title}));
    p.groups.forEach(function(g){sel.appendChild(el("option",{value:"#/c/"+c.id+"/"+g.sectionKey,text:"　"+c.id+" "+p.title+" / "+g.title}));});});
  if(val&&![].some.call(sel.options,function(o){return o.value===val;}))sel.appendChild(el("option",{value:val,text:val}));sel.value=val||"";}

/* ---------- お知らせ ---------- */
function newsRow(u){var id="n"+Math.random().toString(36).slice(2,8);
  var r=el("div",{className:"news-row"});r._u=u;if(u.auto)r.dataset.auto="1";
  var date=el("input",{type:"date",id:id+"d",value:u.date}),kind=el("select",{id:id+"k"}),title=el("input",{type:"text",id:id+"t",value:u.title.ja||""}),
      sum=el("textarea",{id:id+"s",value:(u.summary&&u.summary.ja)||""}),link=el("select",{id:id+"l"});
  Object.keys(KINDS).forEach(function(k){kind.appendChild(el("option",{value:k,text:KINDS[k]}));});kind.value=u.kind;linkOptions(link,(u.links||[])[0]||"",true);
  var del=el("button",{className:"btn danger",type:"button",text:"消す"});armed(del,"本当に消す",function(){r.remove();histNews.commit();say("消しました。「保存して公開する」を押すと反映されます。");});
  function f(lbl,ctl,cls){return el("div",{className:cls||""},[el("label",{htmlFor:ctl.id,text:lbl}),ctl]);}
  var more=(u.links||[]).length>1?el("p",{className:"r-note",text:"ほかに関係する箇所が "+(u.links.length-1)+" か所あります(そのまま残ります)。"}):null;
  [f("日付",date),f("種類",kind),f("題名",title),f("変更の中身(空でもよい)",sum,"wide"),f("関係する箇所",link,"wide"),more,el("div",{className:"del"},[del])].forEach(function(x){if(x)r.appendChild(x);});return r;}
function readNews(){return [].map.call(document.querySelectorAll(".news-row"),function(r){var u=clone(r._u),i=r.querySelectorAll("input,select,textarea");
  var date=i[0].value,kind=i[1].value,title=i[2].value,sum=i[3].value,link=i[4].value;
  if(title!==(u.title.ja||"")){u.title={ja:title};}if(sum!==((u.summary&&u.summary.ja)||"")){u.summary={ja:sum};}
  u.date=date;u.kind=kind;var links=(u.links||[]).slice(1);u.links=link?[link].concat(links):links;return u;});}
function fillNews(arr){var box=$("news-list");box.textContent="";arr.forEach(function(u){box.appendChild(newsRow(u));});}
function buildNews(){fillNews(RMStore.load().news);histNews.reset();}
histNews=new Hist(readNews,fillNews);
$("tab-news").addEventListener("input",function(){histNews.record();});$("tab-news").addEventListener("change",function(){histNews.record();});
$("news-add").addEventListener("click",function(){if(!guard())return;var r=newsRow({id:"n"+Date.now(),date:RMStore.today(),kind:"rule",title:{ja:""},summary:{ja:""},links:[]});
  $("news-list").insertBefore(r,$("news-list").firstChild);r.querySelector("input[type=text]").focus();histNews.commit();});
$("news-save").addEventListener("click",function(){if(!guard())return;var out=readNews();
  for(var i=0;i<out.length;i++){if(!out[i].date||!out[i].title.ja.trim()){say("日付か題名が空のお知らせがあります。入れるか、「消す」を押してください。");return;}out[i].title.ja=out[i].title.ja.trim();}
  out.sort(function(a,b){return b.date.localeCompare(a.date);});var d=RMStore.load();d.draftNews=out;RMStore.save(d);
  openConfirm({title:"お知らせの公開前の確認",after:"index.html?preview=1#/updates",before:"index.html#/updates",top:"index.html?preview=1#/#h-new",ok:"この内容で公開する",
    onOk:function(){var e=RMStore.load();e.news=e.draftNews;delete e.draftNews;RMStore.save(e);buildNews();showPublished("お知らせを公開しました("+RMStore.now()+")。","index.html#/updates");},
    onCancel:function(){var e=RMStore.load();delete e.draftNews;RMStore.save(e);}});});

/* ---------- ルールの章 ---------- */
var cur=null,ed=null,saveT=null;
function chName(c){return ((c.draft||c.pub).title||"").trim()||"(題名なし)";}
function buildPick(){var d=RMStore.load(),box=$("pagepick");box.textContent="";buildGone(d);d.chapters.forEach(function(c){if(c.off==="removed")return;
  var b=el("button",{type:"button",text:c.id+" "+chName(c)+(c.off?"(まだ公開していません)":c.draft?"(下書きあり)":"")});if(window.RMIcons)b.insertAdjacentHTML("afterbegin",RMIcons.icon(c.id));b.style.setProperty("--c",c.color);b.setAttribute("aria-pressed",cur===c.id?"true":"false");
  b.addEventListener("click",function(){openPage(c.id);});box.appendChild(b);});}
function allIds(d){var s={};(d.usedIds||[]).forEach(function(x){s[x]=1;});d.chapters.forEach(function(c){[c.pub,c.draft].forEach(function(p){if(p)p.groups.forEach(function(g){g.rules.forEach(function(r){s[r.id]=1;});});});});
  if(ed)ed.groups.forEach(function(g){g.rules.forEach(function(r){s[r.id]=1;});});return s;}
function newId(){var d=RMStore.load(),cnt={},best="RM-"+cur,n=0;
  ed.groups.forEach(function(g){g.rules.forEach(function(r){var p=r.id.slice(0,5);cnt[p]=(cnt[p]||0)+1;if(cnt[p]>n){n=cnt[p];best=p;}});});
  var used=allIds(d),max=0;Object.keys(used).forEach(function(x){if(x.indexOf(best+"-")===0){var v=parseInt(x.slice(6),10);if(v>max)max=v;}});
  return best+"-"+String(max+1).padStart(3,"0");}
function newSec(){var max=0;ed.groups.forEach(function(g){var m=(g.sectionKey||"").match(/-(\d+)$/);if(m&&+m[1]>max)max=+m[1];});return "sec-"+cur+"-"+String(max+1).padStart(2,"0");}
function yen(n){return Number(n).toLocaleString("ja-JP");}
function renderEditor(){var box=$("groups");box.textContent="";var col=chapterOf(RMStore.load(),cur).color;
  $("c-title").value=ed.title||"";$("c-sub").value=ed.subtitle||"";$("c-desc").value=ed.desc||"";$("c-cat").value=ed.cat||RMStore.CATS[cur]||"other";
  ed.groups.forEach(function(g,gi){var gid="g"+gi,gb=el("section",{className:"g-box"});gb.style.setProperty("--c",col);
    var gt=el("input",{type:"text",id:gid+"t",value:g.title});gt.addEventListener("input",function(){g.title=gt.value;changed();});
    var gu=el("button",{className:"btn",type:"button",text:"見出しを上へ",disabled:gi===0}),gd=el("button",{className:"btn danger",type:"button",text:"見出しごと消す"});
    gu.addEventListener("click",function(){ed.groups.splice(gi-1,0,ed.groups.splice(gi,1)[0]);changed(true);});
    armed(gd,"本当に消す("+g.rules.length+"項目)",function(){ed.groups.splice(gi,1);changed(true);say("見出し「"+g.title+"」を消しました。");});
    gb.appendChild(el("div",{className:"g-head"},[el("div",{className:"f"},[el("label",{htmlFor:gid+"t",text:"見出し"}),gt]),gu,gd]));
    g.rules.forEach(function(r,ri){var rid=gid+"r"+ri,row=el("div",{className:"r-row"}),field;
      var idl=el("div",{className:"r-id"},[el("b",{text:r.id}),r._new?el("span",{text:"新しく足した項目"}):null]);
      if(r.fineName!=null){var fn=el("input",{type:"text",id:rid+"n",value:r.fineName}),fa=el("input",{type:"text",id:rid+"a",value:yen(r.amountYen),inputMode:"numeric"});
        var sync=function(){r.fineName=fn.value;var v=parseInt(fa.value.replace(/[^\d]/g,""),10);r.amountYen=isNaN(v)?0:v;r.text=r.fineName+"："+yen(r.amountYen)+"円";changed();};
        fn.addEventListener("input",sync);fa.addEventListener("input",sync);
        field=el("div",{className:"two"},[el("div",{},[el("label",{htmlFor:rid+"n",text:"罪状"}),fn]),el("div",{},[el("label",{htmlFor:rid+"a",text:"罰金額(円)"}),fa])]);}
      else if(r.url){var ut=el("input",{type:"text",id:rid+"x",value:r.text}),uu=el("input",{type:"url",id:rid+"u",value:r.url});
        ut.addEventListener("input",function(){r.text=ut.value;changed();});uu.addEventListener("input",function(){r.url=uu.value.trim();changed();});
        field=el("div",{},[el("label",{htmlFor:rid+"x",text:"リンクの文"}),ut,el("label",{htmlFor:rid+"u",text:"リンク先(https:// から)"}),uu]);}
      else{var ta=el("textarea",{id:rid,value:r.text,rows:3});ta.setAttribute("aria-label",r.id+" の本文");ta.addEventListener("input",function(){r.text=ta.value;changed();});
        field=el("div",{},[ta,r.images&&r.images.length?el("p",{className:"r-note",text:"図解 "+r.images.length+"枚が付いています(この画面では変えられません)。"}):null,
          el("p",{className:"r-note",text:"「※」から後ろは、サイトでは補足として次の行に出ます。"}),engBox(r,ta,rid)]);}
      var up=el("button",{className:"btn",type:"button",text:"上へ",disabled:ri===0}),dn=el("button",{className:"btn",type:"button",text:"下へ",disabled:ri===g.rules.length-1}),del=el("button",{className:"btn danger",type:"button",text:"消す"});
      up.addEventListener("click",function(){g.rules.splice(ri-1,0,g.rules.splice(ri,1)[0]);changed(true);});
      dn.addEventListener("click",function(){g.rules.splice(ri+1,0,g.rules.splice(ri,1)[0]);changed(true);});
      armed(del,"本当に消す",function(){g.rules.splice(ri,1);changed(true);say(r.id+" を消しました(番号は二度と使いません)。");});
      row.appendChild(idl);row.appendChild(field);row.appendChild(el("div",{className:"r-ops"},[up,dn,del]));gb.appendChild(row);});
    var add=el("button",{className:"btn g-add",type:"button",text:"この見出しにルールを1つ足す"});
    add.addEventListener("click",function(){var r={id:newId(),text:"",images:[],_new:true};g.rules.push(r);changed(true);var t=document.getElementById(gid+"r"+(g.rules.length-1));if(t)t.focus();});
    gb.appendChild(add);box.appendChild(gb);});}
/* ---------- 英語の自動の訳 ----------
   まだ訳していない文を、学習済みモデルで訳して保存する(d.tr)。モデルはこのブラウザの中で動き、文章は外へ出ない。
   Discord から変えた文は、次に管理画面を開いたときに訳す。 */
var ejTimer=null,ejRun=null,ejFail=false,engShow=[];
function ejSay(m,state){var b=$("eng-job");b.textContent=m;b.dataset.state=state||"";}
function engJob(){clearTimeout(ejTimer);ejTimer=null;if(ejRun)return ejRun;if(!RMStore.isAdmin()||ejFail)return Promise.resolve();
  var m=RMStore.enMissing(RMStore.load()),list=m.need;if(!list.length)return Promise.resolve();var made={};
  ejSay("英語の訳を準備しています(はじめの1回だけ約50MBを読み込みます)…","saving");
  ejRun=RMNmt.load(function(p){ejSay("英語の訳を準備しています(はじめの1回だけ約50MBを読み込みます)… "+p+"%","saving");}).then(function(){
    return list.reduce(function(p,ja,i){return p.then(function(){ejSay("英語に訳しています… "+(i+1)+" / "+list.length,"saving");return RMNmt.text(ja);}).then(function(r){made[ja]=r.bad?{d:r.e,why:r.bad}:r.e;});},Promise.resolve());
  }).then(function(){ejRun=null;if(!RMStore.isAdmin())return;var d=RMStore.load(),keep=RMStore.enMissing(d).keep,tr={};
      Object.keys(d.tr||{}).forEach(function(k){if(keep[k])tr[k]=d.tr[k];});Object.keys(made).forEach(function(k){if(keep[k])tr[k]=made[k];});d.tr=tr;RMStore.save(d);RMStore.setTr(tr);
      engShow=engShow.filter(function(f){return f();});var ng=Object.keys(made).filter(function(k){return typeof made[k]!=="string"&&keep[k];}).length;ejSay("英語に訳しました"+(ng?"("+ng+"件は確かめが必要です。本文の下の赤い字を見てください)":"")+"。","saved");
      return RMStore.enMissing(d).need.length?engJob():null;},
    function(e){ejRun=null;ejFail=true;ejSay("英語の自動の訳を作れませんでした("+e.message+")。簡易の訳で出します。画面を読み込み直すと、もう一度試します。","error");});
  return ejRun;}
function engSoon(){clearTimeout(ejTimer);ejTimer=setTimeout(engJob,1600);}
/* 公開の前に、訳が終わるのを待つ */
function engReady(then){if(ejFail||!ejRun&&!RMStore.enMissing(RMStore.load()).need.length){then();return;}say("英語の訳を仕上げています。終わると確認画面が開きます。");engJob().then(function(){say("");then();});}
/* ルールの下に出す英語。日本語を直すと訳し直す。手で直した英語は、日本語が変わらない間だけ使う */
function engBox(r,ta,rid,onEdit){var changed=onEdit||pageChanged;var how=el("p",{className:"r-note"}),out=el("p",{className:"en-out"}),edit=el("textarea",{id:rid+"e",rows:3,hidden:true}),bt=el("button",{className:"btn",type:"button",text:"英語を直す"}),re=el("button",{className:"btn",type:"button",text:"自動の訳に戻す"}),yes=el("button",{className:"btn",type:"button",text:"この訳で出す"}),timer;
  out.lang=edit.lang="en";edit.setAttribute("aria-label",r.id+" の英語");
  function show(){var e=r.text.trim()?RMStore.enText(r):{text:"",how:"empty"};
    how.textContent={official:"英語(運営の訳)",manual:"英語(手で直したもの)",auto:"英語(自動の訳)",empty:"英語: 本文を書くと、ここに自動の訳が出ます。"}[e.how]||(e.draft?"英語: この訳は意味がずれているかもしれないので、英語のページには日本語で出します。合っていれば「この訳で出す」、違えば「英語を直す」を押してください。(気になる点: "+e.why+")":ejFail?"英語: 訳せませんでした。英語のページにも日本語で出ます。「英語を直す」で書けます。":"英語: 訳しています…");
    how.classList.toggle("en-ng",e.how===""&&(!!e.draft||ejFail));out.textContent=e.text||e.draft||"";out.hidden=!(e.text||e.draft)||!edit.hidden;bt.hidden=e.how==="empty"||!edit.hidden;re.hidden=!r.en;yes.hidden=!e.draft||!!e.text||!edit.hidden;return e;}
  yes.addEventListener("click",function(){var e=RMStore.enText(r);if(!e.draft)return;r.en={ja:r.text,text:e.draft};show();changed();});
  ta.addEventListener("input",function(){if(r.en){delete r.en;}edit.hidden=true;clearTimeout(timer);timer=setTimeout(show,250);});
  bt.addEventListener("click",function(){var e0=show();edit.value=e0.text||e0.draft||"";edit.hidden=false;show();edit.focus();});
  edit.addEventListener("input",function(){var v=edit.value.trim();if(v)r.en={ja:r.text,text:v};else delete r.en;show();changed();});
  re.addEventListener("click",function(){delete r.en;edit.hidden=true;show();changed();});
  engShow.push(function(){if(!out.isConnected)return false;show();return true;});show();return el("div",{className:"en-box"},[how,out,edit,el("div",{className:"en-ops"},[yes,bt,re])]);}
function cleanCopy(o){var c=clone(o);c.groups.forEach(function(g){g.rules.forEach(function(r){delete r._new;});});return c;}
function pageChanged(structural){engSoon();if(structural)renderEditor();histPage[structural?"commit":"record"]();autosave();crumbs();}
["c-title","c-sub","c-desc"].forEach(function(id){$(id).addEventListener("input",function(){if(!ed)return;ed[{"c-title":"title","c-sub":"subtitle","c-desc":"desc"}[id]]=$(id).value;changed();});});
$("g-add").addEventListener("click",function(){if(!guard()||!ed)return;ed.groups.push({title:"新しい見出し",rules:[],sectionKey:newSec()});changed(true);var bs=document.querySelectorAll(".g-box input[type=text]");if(bs.length)bs[bs.length-1].select();});
$("c-cat").addEventListener("change",function(){if(!ed)return;ed.cat=$("c-cat").value;changed();});
histPage=new Hist(function(){return ed;},function(s){ed=s;renderEditor();autosave();crumbs();});
function pstate(){var c=chapterOf(RMStore.load(),cur);$("pstate").textContent=c.off?"まだサイトに出ていない章です。「公開する」を押すと、サイトに出ます。":c.draft?"下書きがあります(まだ公開していません)。":"いまの内容が公開中です。公開: "+c.at;}
function openPage(id){if(!guard())return;flushDraft();cur=id;var c=chapterOf(RMStore.load(),id);
  $("eng-note").textContent="英語版は、日本語を書くと自動で訳します。訳は各ルールの下に出ます。変だと思ったら「英語を直す」で書き換えられます。確かめが必要な訳は赤い字で知らせ、直すまで英語のページには日本語のまま出します。";
  $("p-discard").hidden=!!c.off;$("h-remove").textContent=c.off&&!c.history.length?"この章を消す":"この章をサイトから外す";$("ch-remove").textContent=$("h-remove").textContent;$("ch-remove").hidden=$("h-remove").hidden=$("remove-help").hidden=!!(c.off&&c.history.length);
  $("remove-help").textContent=c.off?"まだ公開していない章なので、書いた内容ごと消えます。元に戻せません。":"公開前の確認画面が開きます。外した章は消えずに残り、あとから元に戻せます。";ed=clone(c.draft||c.pub);$("editor-wrap").hidden=false;
  $("p-note").value="";$("p-type").value="rule";$("p-post").checked=true;renderEditor();buildPick();pstate();buildHistory();histPage.reset();crumbs();$("c-title").focus();}
function buildHistory(){var c=chapterOf(RMStore.load(),cur),ul=$("history");ul.textContent="";
  if(!c.history.length){ul.appendChild(el("li",{text:"まだありません。公開するたびに、前の内容がここに残ります(20件まで)。"}));return;}
  c.history.forEach(function(h){var b=el("button",{className:"btn",type:"button",text:"この内容を下書きに戻す"});
    b.addEventListener("click",function(){if(!guard())return;clearTimeout(saveT);var d=RMStore.load(),q=chapterOf(d,cur);q.draft=clone(h.data);RMStore.save(d);ed=null;openPage(cur);say("下書きに戻しました。確認して「公開する」を押してください。");});
    ul.appendChild(el("li",{},[el("span",{text:h.at+" に公開していた内容"}),b]));});}
function saveDraft(quiet){if(!cur||!ed||!RMStore.isAdmin())return;var d=RMStore.load(),c=chapterOf(d,cur);c.draft=cleanCopy(ed);RMStore.save(d);pstate();buildPick();say(quiet?"下書きを自動で保存しました。":"下書きを保存しました。");}
function autosave(){clearTimeout(saveT);saveT=setTimeout(function(){saveDraft(true);},1000);}
function flushDraft(){if(saveT){clearTimeout(saveT);saveT=null;saveDraft(true);}}
$("p-save").addEventListener("click",function(){if(!guard())return;clearTimeout(saveT);saveDraft(false);});
function problems(){if(!(ed.title||"").trim())return "章の題名を入れてください。";
  for(var i=0;i<ed.groups.length;i++){var g=ed.groups[i];if(!g.title.trim())return (i+1)+"つ目の見出しが空です。";
    for(var j=0;j<g.rules.length;j++){var r=g.rules[j];if(!String(r.text).trim())return "「"+g.title+"」の "+r.id+" の本文が空です。書くか、「消す」を押してください。";
      if(r.url&&!/^https:\/\//.test(r.url))return r.id+" のリンク先は https:// から始めてください。";}}
  if(!ed.groups.length)return "見出しが1つもありません。";if(chapterOf(RMStore.load(),cur).off&&!ed.groups.some(function(g){return g.rules.length;}))return "ルールが1つもありません。「この見出しにルールを1つ足す」を押して書いてください。";return "";}
$("p-preview").addEventListener("click",function(){if(!guard()||!cur)return;clearTimeout(saveT);saveDraft(true);
  openConfirm({title:"「"+(ed.title||"この章")+"」の見た目の確認(まだ公開していません)",after:"index.html?preview=1#/c/"+cur,before:chapterOf(RMStore.load(),cur).off?null:"index.html#/c/"+cur,ok:null});});
function autoEntry(fresh){if(!$("p-post").checked)return null;var note=$("p-note").value.trim(),day=RMStore.today();
  return {id:"auto-"+cur+"-"+day,date:day,kind:$("p-type").value,title:{ja:note||("「"+ed.title.trim()+(fresh?"」の章を追加しました":"」を更新しました"))},summary:{ja:""},links:["#/c/"+cur],auto:true};}
function withAuto(list,entry){var out=list.filter(function(u){return !(entry&&u.id===entry.id);});if(entry)out.unshift(entry);return out.sort(function(a,b){return b.date.localeCompare(a.date);}).slice(0,200);}
$("p-publish").addEventListener("click",function(){if(!guard()||!cur)return;var p=problems();if(p){say(p);return;}clearTimeout(saveT);saveDraft(true);engReady(publishCheck);});
function publishCheck(){if(!cur)return;
  var d=RMStore.load(),fresh=!!chapterOf(d,cur).off,entry=autoEntry(fresh);d.draftNews=withAuto(d.news,entry);RMStore.save(d);
  openConfirm({title:"公開前の確認: 「"+ed.title.trim()+"」",after:"index.html?preview=1#/c/"+cur,before:fresh?null:"index.html#/c/"+cur,top:entry?"index.html?preview=1#/#h-new":null,ok:"この内容で公開する",
    onOk:function(){doPublish(entry);},onCancel:function(){var e=RMStore.load();delete e.draftNews;RMStore.save(e);}});}
function doPublish(entry){if(!guard()||!cur)return;var p=problems();if(p){say(p);return;}
  var d=RMStore.load(),c=chapterOf(d,cur),data=cleanCopy(ed);data.title=data.title.trim();
  if(c.pub.groups.length)c.history.unshift({data:c.pub,at:c.at});delete c.off;c.history=c.history.slice(0,20);c.pub=data;c.at=RMStore.now();c.draft=null;c.editedAt=c.at;
  var used={};(d.usedIds||[]).forEach(function(x){used[x]=1;});data.groups.forEach(function(g){g.rules.forEach(function(r){if(!used[r.id]){used[r.id]=1;d.usedIds.push(r.id);}});});
  d.news=withAuto(d.news,entry);delete d.draftNews;RMStore.save(d);var id=cur;buildNews();
  showPublished("「"+data.title+"」を公開しました("+c.at+")。"+(entry?"トップの「最近の更新」にも自動で載せました。":"サイトに反映されています。"),"index.html#/c/"+id);}
armed($("p-discard"),"本当に捨てる",function(){if(!guard()||!cur)return;clearTimeout(saveT);saveT=null;var d=RMStore.load(),c=chapterOf(d,cur);c.draft=null;RMStore.save(d);ed=null;var id=cur;cur=null;openPage(id);say("下書きを捨てました。");});

/* ---------- 章を足す・並べ替える・外す ---------- */
/* 章の番号は、いまある章・消した章・使ったことのあるルール番号のどれとも重ならない、次の番号にする */
function nextChapter(d){var max=0;d.chapters.forEach(function(c){max=Math.max(max,+c.id);});Object.keys(allIds(d)).forEach(function(x){var m=/^RM-(\d\d)-/.exec(x);if(m)max=Math.max(max,+m[1]);});return max+1;}
$("ch-add").addEventListener("click",function(){if(!guard())return;flushDraft();var d=RMStore.load(),n=nextChapter(d);if(n>99){say("章の番号が99まで埋まっているため、足せません。");return;}
  var id=String(n).padStart(2,"0"),blank={id:id,title:"",subtitle:"",desc:"",cat:"other",groups:[]},draft=clone(blank);draft.groups.push({title:"基本のルール",rules:[],sectionKey:"sec-"+id+"-01"});
  d.usedIds.push("RM-"+id+"-000"); // この章の番号を使ったしるし(章を消しても使い回さない)
  d.chapters.push({id:id,color:RMStore.COLORS[n%RMStore.COLORS.length],pub:blank,at:"",editedAt:null,draft:draft,history:[],off:"new"});RMStore.save(d);
  openPage(id);say("章を足しました。題名とルールを書いて「公開する」を押すまで、サイトには出ません。");});
var order=null;
function drawSort(focus){var d=RMStore.load(),ol=$("sort-list");ol.textContent="";order.forEach(function(id,i){var name=chName(chapterOf(d,id));
  var up=el("button",{className:"btn",type:"button",text:"上へ",disabled:i===0}),dn=el("button",{className:"btn",type:"button",text:"下へ",disabled:i===order.length-1});
  up.setAttribute("aria-label",name+"を上へ");dn.setAttribute("aria-label",name+"を下へ");
  up.addEventListener("click",function(){order.splice(i-1,0,order.splice(i,1)[0]);drawSort([i-1,0]);});dn.addEventListener("click",function(){order.splice(i+1,0,order.splice(i,1)[0]);drawSort([i+1,1]);});
  ol.appendChild(el("li",{},[el("span",{text:id+" "+name}),up,dn]));});
  if(focus){var b=ol.children[focus[0]].querySelectorAll("button");(b[focus[1]].disabled?b[1-focus[1]]:b[focus[1]]).focus();}}
function sortOpen(on){$("sort-box").hidden=!on;$("ch-sort").setAttribute("aria-expanded",on?"true":"false");if(on){closePage();order=RMStore.load().chapters.filter(function(c){return c.off!=="removed";}).map(function(c){return c.id;});drawSort();crumbs();}}
$("ch-sort").addEventListener("click",function(){if(guard())sortOpen($("sort-box").hidden);});$("sort-no").addEventListener("click",function(){sortOpen(false);});
$("sort-ok").addEventListener("click",function(){if(!guard())return;var d=RMStore.load();d.draftOrder=order.slice();RMStore.save(d);
  openConfirm({title:"章の並び順の公開前の確認",after:"index.html?preview=1#/rules",before:"index.html#/rules",top:"index.html?preview=1#/#h-cat",ok:"この並び順で公開する",
    onOk:function(){var e=RMStore.load(),o=e.draftOrder;delete e.draftOrder;function at(c){var i=o.indexOf(c.id);return i<0?999:i;}
      e.chapters.sort(function(a,b){return at(a)-at(b);});RMStore.save(e);sortOpen(false);buildPick();showPublished("章の並び順を公開しました("+RMStore.now()+")。","index.html#/rules");},
    onCancel:function(){var e=RMStore.load();delete e.draftOrder;RMStore.save(e);}});});
/* まだ公開していない章は消す。公開中の章は、確認してからサイトから外す(内容と履歴は残す) */
function dropNew(){var id=cur;clearTimeout(saveT);saveT=null;var d=RMStore.load();d.chapters=d.chapters.filter(function(c){return c.id!==id;});RMStore.save(d);ed=null;cur=null;$("editor-wrap").hidden=true;buildPick();stepUi();crumbs();say("章を消しました。");}
function takeDown(){flushDraft();var d=RMStore.load(),id=cur,c=chapterOf(d,id),name=c.pub.title;
  if(d.chapters.filter(function(x){return !x.off;}).length<2){say("サイトに出ている章が1つだけなので、外せません。");return;}
  if(String(d.site.mustHref).indexOf("#/c/"+id)===0){say("トップの目立たせたいリンクが、この章に向いています。先に「トップの文章」で行き先を変えてください。");return;}
  var day=RMStore.today(),entry={id:"off-"+id+"-"+day,date:day,kind:"rule",title:{ja:"「"+name+"」の章をなくしました"},summary:{ja:""},links:["#/rules"],auto:true};
  c.removing=true;d.draftNews=withAuto(d.news,entry);RMStore.save(d);
  openConfirm({title:"「"+name+"」をサイトから外す前の確認",after:"index.html?preview=1#/rules",before:"index.html#/rules",top:"index.html?preview=1#/#h-new",ok:"この章を外して公開する",
    onOk:function(){var e=RMStore.load(),x=chapterOf(e,id);delete x.removing;x.off="removed";e.news=withAuto(e.news,entry);delete e.draftNews;RMStore.save(e);buildNews();showPublished("「"+name+"」をサイトから外しました("+RMStore.now()+")。「ルールの章」の「サイトから外した章」から戻せます。","index.html#/rules");buildPick();},
    onCancel:function(){var e=RMStore.load();delete chapterOf(e,id).removing;delete e.draftNews;RMStore.save(e);}});}
(function(){var b=$("ch-remove"),t;b.addEventListener("click",function(){if(!guard()||!cur)return;if(!chapterOf(RMStore.load(),cur).off){takeDown();return;}
  if(b.classList.contains("armed")){clearTimeout(t);b.classList.remove("armed");dropNew();}else{b.classList.add("armed");b.textContent="本当に消す";t=setTimeout(function(){b.classList.remove("armed");b.textContent=$("h-remove").textContent;},4000);}});})();
function buildGone(d){var g=d.chapters.filter(function(c){return c.off==="removed";}),ul=$("gone-list");ul.textContent="";$("gone-box").hidden=!g.length;
  g.forEach(function(c){var b=el("button",{className:"btn",type:"button",text:"下書きに戻す"});b.setAttribute("aria-label",c.pub.title+"を下書きに戻す");
    b.addEventListener("click",function(){if(!guard())return;var e=RMStore.load(),x=chapterOf(e,c.id);x.off="new";if(!x.draft)x.draft=clone(x.pub);RMStore.save(e);openPage(c.id);say("下書きに戻しました。「公開する」を押すと、もう一度サイトに出ます。");});
    ul.appendChild(el("li",{},[el("span",{text:c.id+" "+c.pub.title}),b]));});}

/* ---------- シマトリの開催回 ---------- */
var tw=[],twT=null;
function twSaveDraft(){clearTimeout(twT);twT=null;if(!RMStore.isAdmin()||!RMStore.canTw())return;var d=RMStore.load();
  if(JSON.stringify(tw)===JSON.stringify(RMStore.twOf(d,false)))delete d.draftTw;else d.draftTw=clone(tw);RMStore.save(d);twState();}
function twState(){var on=!!RMStore.load().draftTw;$("tw-state").textContent=on?"下書きがあります(まだ公開していません)。":"いまの内容が公開中です。";$("tw-discard").hidden=!on;}
function twChanged(structural){if(structural)twDraw();engSoon();histTw[structural?"commit":"record"]();clearTimeout(twT);twT=setTimeout(twSaveDraft,800);}
function p2(n){return String(n).padStart(2,"0");}
function dayAdd(day,n){var t=new Date(day+"T12:00:00Z");t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10);}
/* 終わりの時刻が始まりより早ければ、次の日とみなす(22:00〜0:30 など) */
function twTime(e,day,s,t){e.start=day&&s?day+"T"+s:"";e.end=day&&s&&t?(t<=s?dayAdd(day,1):day)+"T"+t:"";}
function twOver(e){return e.end&&Date.parse(e.end+":00+09:00")<Date.now();}
function twName(e){if(!e.start)return "日時がまだの回";var q=e.start.split("T"),m=q[0].split("-");return +m[1]+"月"+ +m[2]+"日("+"日月火水木金土"[new Date(q[0]+"T12:00:00Z").getUTCDay()]+")"+(twOver(e)?" 終わった回":"");}
function twDraw(){var box=$("tw-list");box.textContent="";if(!tw.length)box.appendChild(el("p",{className:"help",text:"開催回がありません。「開催回を1つ足す」を押してください。"}));
  tw.forEach(function(e,ei){var id="tw"+ei,sec=el("section",{className:"g-box tw-ev"+(twOver(e)?" over":"")}),h=el("h2",{text:twName(e)});
    var day=el("input",{type:"date",id:id+"d",value:e.start.slice(0,10)}),s=el("input",{type:"time",id:id+"s",value:e.start.slice(11,16)}),t=el("input",{type:"time",id:id+"e",value:e.end.slice(11,16)}),nx=el("p",{className:"r-note"});
    function next(){nx.textContent=e.end&&e.end.slice(0,10)!==e.start.slice(0,10)?"終わりは次の日の "+e.end.slice(11,16)+" です。":"";h.textContent=twName(e);}
    [day,s,t].forEach(function(x){x.addEventListener("input",function(){twTime(e,day.value,s.value,t.value);if(day.value||s.value||t.value)e._t=[day.value,s.value,t.value];next();twChanged();});});
    if(e._t&&!e.start){day.value=e._t[0];s.value=e._t[1];t.value=e._t[2];}next();
    function f(l,c){return el("div",{},[el("label",{htmlFor:c.id,text:l}),c]);}
    var copy=el("button",{className:"btn",type:"button",text:"写して次の週の回を作る"}),del=el("button",{className:"btn danger",type:"button",text:"この回を消す"});
    copy.addEventListener("click",function(){twAdd(e);});armed(del,"本当に消す",function(){tw.splice(ei,1);twChanged(true);say(twName(e)+"を消しました。「公開する」を押すと、サイトからも消えます。");});
    sec.appendChild(h);sec.appendChild(el("div",{className:"tw-when"},[f("開催日",day),f("始まり",s),f("終わり",t)]));sec.appendChild(nx);
    e.items.forEach(function(it,ii){var k=id+"i"+ii,ti=el("input",{type:"text",id:k+"t",value:it.title}),ta=el("textarea",{id:k,value:it.body,rows:3});
      ti.addEventListener("input",function(){it.title=ti.value;twChanged();});ta.addEventListener("input",function(){it.body=ta.value;twChanged();});
      var up=el("button",{className:"btn",type:"button",text:"上へ",disabled:ii===0}),rm=el("button",{className:"btn danger",type:"button",text:"消す"});
      up.addEventListener("click",function(){e.items.splice(ii-1,0,e.items.splice(ii,1)[0]);twChanged(true);});armed(rm,"本当に消す",function(){e.items.splice(ii,1);twChanged(true);});
      var asRule=new Proxy(it,{get:function(o,p){return p==="text"?o.body:p==="id"?twName(e)+" "+o.title:o[p];}}); // engBox はルール1件の形で受け取る
      sec.appendChild(el("div",{className:"tw-item"},[el("div",{},[el("label",{htmlFor:k+"t",text:"項目の名前"}),ti,el("label",{htmlFor:k,text:"内容"}),ta,engBox(asRule,ta,k,twChanged)]),el("div",{className:"r-ops"},[up,rm])]));});
    var add=el("button",{className:"btn",type:"button",text:"項目を1つ足す"});add.addEventListener("click",function(){e.items.push({title:"",body:""});twChanged(true);var x=$(id+"i"+(e.items.length-1)+"t");if(x)x.focus();});
    sec.appendChild(el("div",{className:"row-actions"},[add,copy,del]));box.appendChild(sec);});}
function twAdd(from){if(!guard()||!RMStore.canTw())return;var e={id:"tw"+Date.now(),start:"",end:"",items:[]},day=RMStore.today();
  if(from&&from.start){var d=dayAdd(from.start.slice(0,10),7);while(d<day)d=dayAdd(d,7);twTime(e,d,from.start.slice(11),from.end.slice(11));e.items=clone(from.items);}
  else e.items=["武器制限","参加制限・蘇生","車両修理"].map(function(x){return {title:x,body:""};});
  tw.unshift(e);twChanged(true);$("tw0d").focus();say(from&&from.start?"前の回を写して、"+twName(e)+"の回を作りました。日時と内容を直してください。":"開催回を足しました。日時と内容を書いてください。");}
function buildTw(){RMStore.setTr(RMStore.load().tr);tw=RMStore.twOf(RMStore.load(),true).sort(function(a,b){return b.start.localeCompare(a.start);});var old=!RMStore.canTw();$("tw-old").hidden=!old;$("tw-add").disabled=$("tw-publish").disabled=old;twDraw();twState();histTw.reset();}
histTw=new Hist(function(){return tw;},function(s){tw=s;twDraw();engSoon();clearTimeout(twT);twT=setTimeout(twSaveDraft,300);});
$("tw-add").addEventListener("click",function(){twAdd(tw.filter(function(e){return e.start;}).sort(function(a,b){return b.start.localeCompare(a.start);})[0]);});
function twProblem(){var seen={},c=chapterOf(RMStore.load(),"07");if(!c||c.off||!c.pub.groups.some(function(g){return g.sectionKey==="sec-07-02";}))return "ギャングルールの章か「シマトリ」の見出しがサイトに無いため、開催回を出す場所がありません。先に「ルールの章」で戻してください。";
  for(var i=0;i<tw.length;i++){var e=tw[i];if(!e.start||!e.end)return "開催日・始まり・終わりが空の回があります。";if(seen[e.start])return twName(e)+"の同じ時刻の回が2つあります。";seen[e.start]=1;
    if(!e.items.length)return twName(e)+"の項目が1つもありません。";for(var j=0;j<e.items.length;j++)if(!e.items[j].title.trim()||!e.items[j].body.trim())return twName(e)+"に、名前か内容が空の項目があります。書くか、「消す」を押してください。";}return "";}
$("tw-publish").addEventListener("click",function(){if(!guard())return;var p=twProblem();if(p){say(p);return;}twSaveDraft();engReady(twCheck);});
function twCheck(){var d=RMStore.load(),day=RMStore.today(),entry=$("tw-post").checked?{id:"auto-tw-"+day,date:day,kind:"rule",title:{ja:$("tw-note").value.trim()||"シマトリの開催回ごとのルールを更新しました"},summary:{ja:""},links:["#/c/07/sec-07-02"],auto:true}:null;
  d.draftNews=withAuto(d.news,entry);RMStore.save(d);
  openConfirm({title:"シマトリの開催回の公開前の確認",after:"index.html?preview=1#/c/07/sec-07-02",before:"index.html#/c/07/sec-07-02",top:entry?"index.html?preview=1#/#h-new":null,ok:"この内容で公開する",
    onOk:function(){var e=RMStore.load();e.tw=clone(tw).map(function(x){delete x._t;x.items.forEach(function(i){i.title=i.title.trim();i.body=i.body.trim();if(i.en&&i.en.ja!==i.body)i.en.ja=i.body;});return x;});delete e.draftTw;delete e.draftNews;e.news=withAuto(e.news,entry);RMStore.save(e);
      $("tw-note").value="";$("tw-post").checked=true;buildNews();buildTw();showPublished("シマトリの開催回を公開しました("+RMStore.now()+")。"+(entry?"トップの「最近の更新」にも自動で載せました。":""),"index.html#/c/07/sec-07-02");},
    onCancel:function(){var e=RMStore.load();delete e.draftNews;RMStore.save(e);}});}
armed($("tw-discard"),"本当に捨てる",function(){if(!guard())return;clearTimeout(twT);twT=null;var d=RMStore.load();delete d.draftTw;RMStore.save(d);buildTw();say("下書きを捨てました。");});

/* ---------- トップの文章 ---------- */
function buildTop(){var s=RMStore.load().site;$("t-h1").value=s.h1;$("t-lead").value=s.lead;$("t-must").value=s.mustText;$("t-dc").value=s.discord===undefined?RMStore.DISCORD:s.discord;linkOptions($("t-href"),s.mustHref,false);histTop.reset();}
function readTop(){return {h:$("t-h1").value,l:$("t-lead").value,m:$("t-must").value,c:$("t-href").value,d:$("t-dc").value};}
function fillTop(s){$("t-h1").value=s.h;$("t-lead").value=s.l;$("t-must").value=s.m;$("t-href").value=s.c;$("t-dc").value=s.d;}
histTop=new Hist(readTop,fillTop);
$("tab-top").addEventListener("input",function(){histTop.record();});$("tab-top").addEventListener("change",function(){histTop.record();});
$("top-save").addEventListener("click",function(){if(!guard())return;var h=$("t-h1").value.trim(),l=$("t-lead").value.trim(),m=$("t-must").value.trim(),dc=$("t-dc").value.trim();
  if(!h||!l||!m){say("空の欄があります。見出し・説明・リンクの文は、3つとも入れてください。");return;}if(dc&&!RMStore.dcOk(dc)){say("Discordの招待リンクは https://discord.gg/ から始まる形で入れてください。");return;}var d=RMStore.load();d.draftSite={h1:h,lead:l,mustText:m,mustHref:$("t-href").value,discord:dc};RMStore.save(d);
  openConfirm({title:"トップの文章の公開前の確認",after:"index.html?preview=1",before:"index.html",ok:"この内容で公開する",
    onOk:function(){var e=RMStore.load();e.site=e.draftSite;delete e.draftSite;RMStore.save(e);showPublished("トップの文章を公開しました("+RMStore.now()+")。","index.html");},
    onCancel:function(){var e=RMStore.load();delete e.draftSite;RMStore.save(e);}});});

/* ---------- バックアップ ---------- */
$("b-export").addEventListener("click",function(){if(!guard())return;flushDraft();var a=el("a",{href:URL.createObjectURL(new Blob([RMStore.exportJSON()],{type:"application/json"})),download:"rm-rulebook-backup-"+RMStore.today()+".json"});document.body.appendChild(a);a.click();a.remove();say("ファイルに書き出しました。");});
$("b-file").addEventListener("change",function(){if(!guard())return;var f=this.files[0],inp=this;if(!f)return;var r=new FileReader();r.onload=function(){try{RMStore.importJSON(r.result);cur=null;ed=null;$("editor-wrap").hidden=true;buildAll();say("ファイルの内容に戻しました。");}catch(e){say("このファイルは読み込めませんでした。この画面で書き出したファイルを選んでください。");}inp.value="";};r.readAsText(f);});
armed($("b-reset"),"本当に最初に戻す",function(){if(!guard())return;clearTimeout(saveT);saveT=null;RMStore.reset().then(function(){cur=null;ed=null;$("editor-wrap").hidden=true;buildAll();say("最初の状態に戻しました。");},function(e){say("戻せませんでした: "+e.message);});});

function buildAll(){engSoon();buildNews();buildPick();buildTw();buildTop();stepUi();}
window.addEventListener("beforeunload",function(){flushDraft();if(twT)twSaveDraft();});
RMStore.ready.then(function(server){
  if(server){$("proto").textContent="入力した内容はサーバーに保存されます。公開するまでは、管理者だけが見られる下書きです。";$("demo-hint").hidden=true;
    $("b-reset-help").textContent="すべての編集が消え、12月16日に公開された内容に戻ります。サイトにもすぐ反映されます(元に戻せないので、先に書き出してください)。";}
  else $("demo-pw").textContent=RMStore.demoPassword;
  show();});
})();
