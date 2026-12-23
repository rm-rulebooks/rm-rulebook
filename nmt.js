/* RM ルールブック: 学習済みモデルを使う翻訳の、前後の処理と検査。
   モデルは RM の用語を知らないので、先に用語を英語へ置き換えて渡し、出てきた英語を検査する。
   数字・禁止・可能・上限などが日本語と合わない訳は使わない。 */
(function(root){"use strict";
/* 用語: 日本語=英語。ここに足すと、モデルの訳でもこの英語になる */
var TERMS="メインジョブ=main job|サブジョブ=side job|白市民パス=White Citizen Pass|白市民=White Citizen|黒市民=Black Citizen|シマトリ=Territory War|略奪=Raiding|超重強盗=Super-Heavy Robbery|準重強盗=Semi-Heavy Robbery|重強盗=Heavy Robbery|軽強盗=Light Robbery|半グレ=unaffiliated criminals|個人医=underground doctor|闇医者=underground doctor|心なき=NPC|犯罪禁止時間=restricted crime hours|ドライブバイ=drive-by shooting|スタンドバイ=standby shooting|ゾンビ行為=zombie behavior|リス狩り=spawn camping|ゴースティング=stream sniping|パワーゲーミング=powergaming|運営=server staff|銃創患者=gunshot-wound patient|帳=barrier|カルテル=cartel|サプレッサー=suppressor|ダーティマネー=dirty money|救急隊=EMS|公務員車両=government-service vehicle|公務員=public servant|盗難車=stolen vehicle|盗品=stolen goods|ロケラン=rocket launcher|ロケットランチャー=rocket launcher|リサセン=recycling center|エスコート=escort|エモート=emote|ウィスパー=whisper|スーパーシャウト=Super Shout|アジト=hideout|出待ち=ambushing|本署=main police station|利確=cashing out|撤退通知=withdrawal notice|グレネード=grenade|ボスバッグ=boss bag|グリッチ=glitch|鎮静剤=sedative|傭兵=mercenary|装甲車=armored vehicle|補填=compensation|金持ちの歪み=money-carrier glitch|歪み=glitch|フリーカ=Fleeca|パレト銀行=Paleto Bank|ユニオン強盗=Union Depository Robbery|ユニオン=Union Depository|メイズバンク=Maze Bank|ボブキャット=Bobcat|アーティファクト=Artifact|ランポカスタム=Rumpo Custom|レギオン=Legion|プリズン=prison|チンチロ=chinchiro|ナイトクラブ=Nightclub|ブースティング=Boosting|ナイトメア=Nightmare|joint店=joint shop|飲食店=restaurant|不具合=bug|ピック=pickup|復帰待ち=waiting to rejoin|銃創=gunshot wound|タレット=turret|サーバー再起動=server restart|フォーラム=forum|ストライキポイント=strike point|ディーラー=vehicle dealer|メカニック=mechanic|ヘリコプター=helicopter|ヘリ=helicopter|金庫=vault|撃ち合い=shootout|受注=accepting a crime job|配信=streaming|人質=hostage|イベント=event|兼業=holding multiple jobs|服装=outfit|副署長=Deputy Chief|署長=Chief|弾薬=ammunition|防弾チョッキ=body armor"
 .split("|").map(function(x){var i=x.indexOf("=");return [x.slice(0,i),x.slice(i+1)];}).sort(function(a,b){return b[0].length-a[0].length;});
function yen(n){return "¥"+Math.round(n).toLocaleString("en-US");}
function money(s){return s.replace(/([\d.,]+)億円?/g,function(x,n){return yen(parseFloat(n.replace(/,/g,""))*1e8);}).replace(/([\d.,]+)万円/g,function(x,n){return yen(parseFloat(n.replace(/,/g,""))*1e4);}).replace(/([\d,]+)円/g,function(x,n){return yen(parseFloat(n.replace(/,/g,"")));});}
/* モデルに渡す日本語。書き方を変えた3通りを作り、検査に通った訳を選ぶ */
function variants(s){
  s=money(s.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248);}));
  /* 決まった略し方を、モデルが読める文に開く */
  s=s.replace(/挙手(して)?待機/g,"手を挙げて待機").replace(/挙手/g,"手を挙げること").replace(/現着せず/g,"現場に到着せず").replace(/現着/g,"現場に到着").replace(/(\d+)人(\d+)(個|回|台|本)/g,"$1人につき$2$3").replace(/1日(\d+)回/g,"1日につき$1回").replace(/出勤中/g,"勤務中").replace(/退勤中/g,"勤務時間外");
  var t=s;TERMS.forEach(function(x){t=t.split(x[0]).join("\u0001"+x[1]+"\u0002");});t=t.replace(/\u0002\u0001/g," ").replace(/\u0001|\u0002/g,"");
  function polite(x){return x.replace(/(禁止|不可|可能|必須|例外|必要|対象|推奨|のみ|まで|以上|以下|なし)。?$/,"$1です。").replace(/BANです。/,"BANの対象です。").replace(/BAN対象です/,"BANの対象になります").replace(/BAN。?$/,"BANになります。").replace(/([^でく不許])可。?$/,"$1可能です。").replace(/不可です/,"できません").replace(/ないこと。?$/,"ないでください。").replace(/すること。?$/,"しなければなりません。").replace(/る(こと)。?$/,"る必要があります。").replace(/を禁止です/,"は禁止です");}
  return [polite(t),t,polite(s)].filter(function(x,i,a){return a.indexOf(x)===i;});}
function cap(s){return s.replace(/^[a-z]/,function(c){return c.toUpperCase();});}
/* モデルの癖を、ルールの文らしい言い方に直す */
function polish(e){e=e.trim().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/(\d)([a-z]{4,})/g,"$1 $2")
  .replace(/\bresuscitation\b/g,"revival").replace(/\bresuscitated\b/g,"revived").replace(/\bresuscitate\b/g,"revive").replace(/\bcivil servants?\b/g,function(x){return /s$/.test(x)?"public servants":"public servant";}).replace(/\bgangsters\b/g,"gang members").replace(/\b(the )?server staff\b/gi,"staff").replace(/\bmanagement\b/g,"staff").replace(/\bto participate\b/g,"to participate")
  .replace(/^(It is|It's) (?:strictly |also )?(prohibited|forbidden|not allowed|not permitted) to /i,"Do not ").replace(/^You are not allowed to /i,"Do not ").replace(/^You (can't|cannot|can not) /i,"You may not ").replace(/^(Don't|Please do not|Please don't) /i,"Do not ").replace(/^Please /,"").replace(/\bhalf an hour\b/g,"30 minutes").replace(/\ban hour and a half\b/g,"90 minutes").replace(/\bbe BAN\b/g,"be banned").replace(/\b(eligible for|subject to|a target of|the target of|targeted by) (a |the )?BAN\b/g,"subject to a ban").replace(/\bBAN\b/g,"ban").replace(/\b(White|Black) Citizen\b(?! Pass| category)/g,"$1 Citizens").replace(/\b(an?|the|each|one|every) (White|Black) Citizens\b/gi,"$1 $2 Citizen").replace(/([^.]\s)Stolen goods/g,"$1stolen goods").replace(/Semi-heavy/g,"Semi-Heavy").replace(/\bcancelled\b/g,"canceled").replace(/^We do not\b/,"Staff do not").replace(/\b(A rant|Rants?|Ranting) (to|at|against) /i,"Abusive language toward ")
  .replace(/^It is necessary not to /i,"Do not ").replace(/^It is necessary to /i,"You must ").replace(/^(It is|It's) possible to /i,"You may ").replace(/, it is necessary to /g,", you must ").replace(/, (it is|it's) (prohibited|forbidden) to /g,", do not ").replace(/, it is possible to /g,", you may ").replace(/\bWe (must|have to)\b/g,"You must").replace(/\bwe (must|have to)\b/g,"you must").replace(/\bhave to\b/g,"must").replace(/\bshould\b/g,"must").replace(/\bmust be sure to\b/g,"must")
  .replace(/^(The )?[Aa]cts? of (\w+ing)\b/,"$2").replace(/^(?:Prohibiting|Prohibition of|It prohibits|Prohibits|Prohibit|Prohibited) (?:the )?(.+)\.$/i,function(x,a){return cap(a)+" is prohibited.";}).replace(/\bYou can\b(?!')/g,"You may").replace(/\byou can\b(?!')/g,"you may");
  return cap(e).replace(/\s+/g," ");}
var W={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,eighteen:18,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,ninety:90,hundred:100,thousand:1000,million:1e6,billion:1e9,once:1,twice:2,single:1,double:2,first:1,second:2,third:3,midnight:0,half:0.5,dozen:12};
function numsOf(s,en){var o=[];s=s.replace(/(\d),(?=\d{3})/g,"$1");s.replace(/\d+(\.\d+)?/g,function(x){o.push(Number(x));});if(en)s.toLowerCase().replace(/[a-z]+/g,function(x){if(W[x]!==undefined&&W.hasOwnProperty(x))o.push(W[x]);});return o;}
var VOC=null;
/* 検査。問題があれば理由を返す。空なら合格 */
function check(ja,en){var s=money(ja),e=en.toLowerCase(),bad=[];
  if(!en||/[\u3040-\u30ff\u3400-\u9fff]/.test(en))return ["日本語が残った"];
  var a=numsOf(s),b=numsOf(en,true);a.forEach(function(n){if(b.indexOf(n)<0&&!(n===1&&/\b(a|an|each|per|every|any)\b/.test(e)))bad.push("数字 "+n);});
  numsOf(en).forEach(function(n){if(a.indexOf(n)<0)bad.push("数字 "+n);});if(/\b(million|thousand|billion|hundred|midnight|noon)\b/.test(e))bad.push("数字のことば");
  function need(j,x,name){if(j.test(s)&&!x.test(e))bad.push(name);}
  var NOT=/\b(not|no|never|prohibit\w*|forbid\w*|forbidden|cannot|banned|n't|without|nor|none|neither|only|unable)\b|n't\b/;
  need(/禁止(?!時間)|不可|厳禁|べからず/,/\b(not|no|never|prohibit\w*|forbid\w*|forbidden|cannot|banned)\b|n't\b/,"禁止");
  need(/ない|ません|ず(?=、|に|。|$)|なし|無/,/\b(not|no|never|without|cannot|un\w+|non\w*|none|unless|less|fail\w*|refus\w*|absen\w+|prohibit\w*|forbid\w*|must|only)\b|n't\b|\w+less\b/,"打ち消し");
  if(!/(禁止|不可|ない|ません|ず|なし|無|以外|未満|以下|まで|のみ|だけ|除|例外|制限|外)/.test(s)&&NOT.test(e))bad.push("余分な打ち消し");
  need(/(?:[^不許])可能|[^不許]可(?=。|$|、)|認める|でき(る|ます)/,/\b(can|may|possible|able|allow\w*|permit\w*|available|could|eligible|ok)\b/,"可能");
  need(/例外/,/except/,"例外");need(/以外/,/\b(except|other than|outside|only|besides|apart|non|unless|aside)\b/,"以外");need(/のみ|だけ/,/\b(only|just|sole\w*|exclusive\w*|limited)\b/,"のみ");
  need(/未満/,/\b(less|under|below|fewer|younger)\b/,"未満");need(/以上/,/\b(more|above|least|higher|over|exceed\w*|or older|or greater|up|minimum)\b/,"以上");need(/以下/,/\b(less|below|under|fewer|lower|most|maximum|up to|no more|within)\b/,"以下");
  need(/\d[^、。]{0,4}まで/,/\b(up to|until|maximum|most|only|limit\w*|no more|by|till)\b/,"まで");need(/以内/,/\b(within|up to|less|no more|in)\b/,"以内");need(/場合(?!が)|際は|際に|時は/,/\b(if|when|in case|in the case|in the event|where|while|during|after|unless|whenever|once|upon|at the time|as)\b/,"場合");
  need(/必須|必要|なければな/,/\b(must|required|requires?|need\w*|necessary|essential|mandatory|obligat\w+)\b/,"必須");need(/推奨/,/\b(recommend\w*|advis\w+|encourag\w+)\b/,"推奨");need(/BAN/,/\bban/,"BAN");
  need(/[^直]前(に|は|の|まで)/,/\b(before|prior|ago|previous|front|advance|until|to)\b/,"前");need(/[^最]後(に|は|の|、)/,/\b(after|later|following|once|when|post)\b/,"後");need(/[^水街]中(に|は|の|、)/,/\b(during|while|in|inside|middle|on|under|when|being)\b/,"中");
  TERMS.forEach(function(t){if(s.indexOf(t[0])<0)return;var covered=TERMS.some(function(u){return u[0]!==t[0]&&u[0].indexOf(t[0])>-1&&s.indexOf(u[0])>-1;});if(covered)return;
    var w=t[1].toLowerCase().replace("server staff","staff").split(" ").map(function(x){return x.replace(/(ies|y|s|ing|ed)$/,"");});if(!w.every(function(x){return e.indexOf(x)>-1;}))bad.push("用語 "+t[1]);});
  if(/\b(\w{3,})[\s-]+\1\b/.test(e))bad.push("くり返し");var ws=e.match(/[a-z']+/g)||[],seen={};for(var i=0;i+3<ws.length;i++){var k=ws.slice(i,i+4).join(" ");if(seen[k])bad.push("くり返し");seen[k]=1;}
  if(ws.length<ja.replace(/[^\u3040-\u30ff\u3400-\u9fff]/g,"").length/6)bad.push("短すぎる");
  if(VOC){var src=ja.toLowerCase();ws.forEach(function(x){x=x.replace(/'s?$|^'/g,"");if(x.length<4||VOC[x]||src.indexOf(x)>-1||VOC[x.replace(/s$/,"")]||VOC[x.replace(/(ing|ed)$/,"")]||VOC[x.replace(/(ing|ed)$/,"e")])return;bad.push("知らない単語 "+x);});}
  return bad.filter(function(x,i,a){return a.indexOf(x)===i;});}
function vocab(words){VOC=VOC||{};words.forEach(function(x){VOC[x.toLowerCase()]=1;});TERMS.forEach(function(t){t[1].toLowerCase().split(/[ -]/).forEach(function(x){VOC[x]=1;});});}

/* ---------- モデルを動かす ---------- */
var BASE="nmt/",FILES=["model.part0.bin","model.part1.bin","model.part2.bin"],SIZE=49e6,ready=null,worker=null,seq=0,wait={},onProg=null,got=0;
function call(name){var a=[].slice.call(arguments,1);return new Promise(function(ok,ng){wait[++seq]=[ok,ng];worker.postMessage({id:seq,name:name,args:a});});}
/* 2回目からは、ブラウザにためた物を使う */
function get(f){var u=new URL(BASE+f,location.href).href,cache=window.caches?caches.open("rm-nmt-1").catch(function(){return null;}):Promise.resolve(null);
  return cache.then(function(c){return (c?c.match(u):Promise.resolve(null)).then(function(hit){if(hit)return hit.arrayBuffer().then(function(b){add(b.byteLength);return b;});
    return fetch(u).then(function(r){if(!r.ok||!r.body)throw new Error("翻訳のデータを読み込めませんでした("+f+")");var rd=r.body.getReader(),parts=[];
      return (function next(){return rd.read().then(function(x){if(x.done)return new Blob(parts).arrayBuffer();parts.push(x.value);add(x.value.length);return next();});})();
    }).then(function(b){if(c)c.put(u,new Response(b)).catch(function(){});return b;});});});}
function add(n){got+=n;if(onProg)onProg(Math.min(99,Math.round(got/SIZE*100)));}
function gunzip(bufs){return new Response(new Blob(bufs).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();}
function load(prog){onProg=prog||onProg;if(ready)return ready;got=0;
  ready=Promise.resolve().then(function(){if(!window.WebAssembly||!window.DecompressionStream||!window.Worker)throw new Error("このブラウザでは自動翻訳を動かせません");
    return Promise.all([Promise.all(FILES.map(get)).then(gunzip),get("lex.bin").then(function(b){return gunzip([b]);}),get("vocab.bin").then(function(b){return gunzip([b]);}),
      fetch(BASE+"words.txt").then(function(r){return r.text();})]);}).then(function(r){
    vocab(r[3].split(" "));vocab(JSON.stringify(window.RM_SEED.en).match(/[A-Za-z']+/g));
    worker=new Worker(BASE+"translator-worker.js");
    return new Promise(function(ok,ng){worker.onerror=function(e){ng(new Error(e.message||"自動翻訳を始められませんでした"));};
      worker.onmessage=function(e){var p=wait[e.data.id];if(!p)return;delete wait[e.data.id];if(e.data.error)p[1](new Error(e.data.error.message||"自動翻訳で失敗しました"));else p[0](e.data.result);};
      call("initialize",{cacheSize:0,useNativeIntGemm:false}).then(function(){return call("loadTranslationModel",{from:"ja",to:"en"},{model:r[0],shortlist:r[1],vocabs:[r[2]],qualityModel:null});}).then(ok,ng);});
  });
  ready.catch(function(){ready=null;if(worker){worker.terminate();worker=null;}});return ready;}
function model(list){return call("translate",{models:[{from:"ja",to:"en"}],texts:list.map(function(x){return {text:x,html:false,qualityScores:false};})}).then(function(r){return r.map(function(x){return x.target.text;});});}

/* 1文: 運営の対訳 → 短い文は決まった言い方 → モデル(検査つき) → 決まった言い方 → 下書き */
function one(s){var T=root.RMTranslate,note=/^※/.test(s)?"Note: ":"",x=s.replace(/^※\s*/,"").trim(),m;
  if(!/[\u3040-\u30ff\u3400-\u9fff]/.test(x))return Promise.resolve({e:x});
  var hit=T.memory(x);if(hit)return Promise.resolve({e:(/^(Note|Exception)/.test(hit)?"":note)+hit});
  if((m=/^([^、。：:]{1,24})[：:](?!\d)\s*(.+)$/.exec(x)))return Promise.all([one(m[1]),one(m[2])]).then(function(r){return {e:note+r[0].e.replace(/\.$/,"")+": "+r[1].e,bad:r[0].bad||r[1].bad};});
  if((m=/^[（(](.+)[）)]$/.exec(x)))return one(m[1]).then(function(r){return {e:"("+r.e+")",bad:r.bad};});
  var rule=T.sentence(x);if(rule&&x.length<=16)return Promise.resolve({e:note+rule});
  var v=variants(x);return model(v).then(function(r){var c=r.map(function(e){e=polish(e);if(!/[。]$/.test(x)&&x.length<20)e=e.replace(/\.$/,"");return {e:e,b:check(x,e)};}),g=c.filter(function(y){return !y.b.length;})[0];
    if(g)return {e:note+g.e};if(rule)return {e:note+rule};c.sort(function(a,b){return a.b.length-b.b.length;});return {e:note+c[0].e,bad:c[0].b.join("、")};});}
/* 文章: 行と文の区切りを保って訳す。{e:英語, bad:検査に引っかかった理由(合格なら無し)} */
function text(ja){var bad=[],p=Promise.resolve(),out=[];ja.split("\n").forEach(function(l,i){out[i]=[];var h=/^[・•]\s*/.test(l)?"• ":"";root.RMTranslate.split(l.replace(/^[・•]\s*/,"")).forEach(function(s){p=p.then(function(){return one(s);}).then(function(r){out[i].push(r.e);if(r.bad)bad.push(r.bad);});});p=p.then(function(){if(h&&out[i].length)out[i][0]=h+out[i][0];});});
  return p.then(function(){return {e:out.map(function(l){return l.join(" ");}).join("\n"),bad:bad.join("、")};});}
root.RMNmt={load:load,text:text};
root.RMNmtCore={variants:variants,polish:polish,check:check,vocab:vocab};
})(typeof window==="undefined"?globalThis:window);
