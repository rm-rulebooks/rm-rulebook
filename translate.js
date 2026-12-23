/* RM ルールブック: 英語版の簡易翻訳(このサイトのために作ったもの。外のサービスは使わない)
   1. 運営が訳した対訳(日英の全ルール)と同じ文なら、その訳を使う。数字だけ違う文も、訳の数字を入れ替えて使う
   2. 対訳に無い文は、下の用語集と、ルールによく出る言い方(〜は禁止、〜すること、〜の場合は など)から組み立てる
   3. 「禁止」などの打ち消しが英語に残っているか、日本語が残っていないかを確かめ、だめなら訳さない(null)
   ことばを足すときは NOUNS か VERBS に1行足す。 */
(function(root){"use strict";
/* ---------- 用語集 ---------- */
var NOUNS="サーバールール=Server Rules|サーバー=server|ルール=rule|規則=rule|運営=staff|管理者=admin|市長=mayor|市民=citizen|全市民=all citizens|白市民=White Citizen|黒市民=Black Citizen|白市民パス=White Citizen Pass|公務員=public servant|プレイヤー=player|他プレイヤー=other players|参加者=participants|代表者=representative|メンバー=members|他メンバー=other members|相手=the other party|本人=the person|他人=other people|他の人=other people|第三者=third party|初心者=new player|支援者=supporter|犯罪者=criminal|犯人=offender|犯罪者側=criminal side|犯罪側=criminal side|PD側=PD side|警察=PD|警察署=police station|本署=main police station|署長=Chief|副署長=Deputy Chief|救急隊=EMS|個人医=underground doctor|闇医者=underground doctor|メカニック=mechanic|ディーラー=vehicle dealer|不動産=real estate|飲食店=restaurant|店舗=shop|お店=shop|店=shop|おもちゃ屋=toy store|武器屋=weapon shop|かばん屋=bag shop|企業=business|組織=organization|ギャング=gang|他ギャング=other gangs|所属ギャング=their gang|半グレ=unaffiliated criminals|カルテル=cartel|傭兵=mercenary|人質=hostage|ボス=boss|患者=patient|銃創患者=gunshot-wound patient|ダウン者=downed player|心なき=NPC|"
+"ジョブ=job|メインジョブ=main job|サブジョブ=side job|兼業=holding multiple jobs|仕事=job|職業=job|役職=position|ランク=rank|給料=salary|"
+"犯罪=crime|全犯罪=all crimes|軽強盗=light robbery|準重強盗=semi-heavy robbery|重強盗=heavy robbery|超重強盗=super-heavy robbery|強盗=robbery|犯罪シーン=crime scene|シーン=scene|犯罪禁止時間=restricted crime hours|犯罪準備=crime preparations|犯罪現場=crime scene|現場=scene|事件現場=incident scene|撃ち合い=shootout|銃撃戦=shootout|チェイス=chase|戦闘=combat|シマトリ=Territory War|略奪=Raiding|抗争=gang conflict|薬物=drug|薬=drug|花=flower|違法物=illegal item|盗品=stolen goods|盗難車=stolen vehicle|ダーティマネー=dirty money|金庫=vault|アジト=hideout|逃げアジト=escape hideout|帳=barrier|ドライブバイ=drive-by|スタンドバイ=standby|ゾンビ行為=zombie behavior|先配置=pre-positioning|出待ち=waiting in ambush|リス狩り=spawn camping|歪み=glitch|不具合=glitch|バグ=bug|グリッチ=glitch|チート=cheats|チートツール=cheat tools|MOD=mod|禁止MOD=prohibited mod|不正=cheating|不正行為=cheating|迷惑行為=disruptive behavior|荒らし行為=disruptive behavior|暴言=abusive language|誹謗中傷=defamation|ハラスメント=harassment|セクハラ=sexual harassment|差別=discrimination|政治=politics|宗教=religion|汚職行為=corruption|汚職=corruption|ルール違反=rule violation|パワーゲーミング=powergaming|ゴースティング=stream sniping|"
+"武器=weapon|銃=gun|ナイフ=knife|グレネード=grenade|スモークグレネード=smoke grenade|ロケットランチャー=rocket launcher|ロケラン=rocket launcher|スナイパー=sniper rifle|爆発物=explosive|サプレッサー=suppressor|弾薬=ammunition|防弾チョッキ=body armor|手錠=handcuffs|鎮静剤=sedative|特殊武器=special weapon|銃創=gunshot wound|"
+"車両=vehicle|車=car|バイク=motorcycle|装甲車=armored vehicle|公務員車両=government-service vehicle|PD車両=PD vehicle|EMS車両=EMS vehicle|ヘリコプター=helicopter|ヘリ=helicopter|PDヘリ=PD helicopter|飛行機=airplane|ボート=boat|船=ship|パトカー=police car|救急車=ambulance|ガレージ=garage|トランク=trunk|タイヤ=tire|ドア=door|鍵=key|家の鍵=house key|家=house|サイレン=siren|エレベーター=elevator|タレット=turret|"
+"アイテム=item|物資=supplies|所持品=belongings|飲食物=food and drinks|食べ物=food|飲み物=drinks|商品=products|景品=prize|賞品=reward|参加賞=participation prize|現金=cash|お金=money|金銭=money|現実の金銭=real money|資金=funds|設立資金=establishment funds|料金=fee|蘇生料金=revival fee|治療料金=treatment fee|蘇生費用=revival fee|蘇生費=revival cost|治療費=treatment cost|罰金=fine|罰金額=fine amount|最低料金=minimum fee|価格=price|値段=price|参加費=entry fee|割引=discount|証拠=evidence|録画=recording|クリップ=clip|スクリーンショット=screenshot|画像=image|動画=video|ゲーム音=in-game audio|チケット=ticket|フォーラム=forum|チャンネル=channel|Discordアカウント=Discord account|アカウント=account|別アカウント=alternate account|サブアカウント=alternate account|キャラクター=character|名前=name|題名=title|内容=details|詳細=details|理由=reason|正当な理由=a valid reason|許可=permission|事前申請=advance application|事前連絡=advance notice|"
+"服装=outfit|服=clothes|衣装=costume|マスク=mask|帽子=hat|装飾品=decorative item|色=color|赤=red|黒=black|白=white|青=blue|緑=green|黄色=yellow|上下=top and bottoms|"
+"無線=radio|ボイスチャット=voice chat|VC=VC|電話=phone|ゲーム内電話=in-game phone|アナウンス=announcement|ゲーム内アナウンス=in-game announcement|配信=stream|配信者=streamer|声=voice|ウィスパー=whisper|スーパーシャウト=Super Shout|エモート=emote|ウォーキングスタイル=walking style|モーション=animation|パルクール=parkour|スライディング=sliding|ブレード=helicopter-blade attack|松葉杖=crutches|車椅子=wheelchair|担架=stretcher|病院=hospital|"
+"場所=place|建物=building|屋上=rooftop|コンテナ=container|橋=bridge|道路=road|駐車場=parking lot|入口=entrance|入り口=entrance|出口=exit|ヘリポート=helipad|空港=airport|会場=venue|イベント会場=event venue|街=city|街中=the city|敷地内=the premises|エリア=area|範囲=range|対象範囲=target area|赤線=red line|下記画像=image below|ガソリンスタンド=gas station|コンビニ=convenience store|銀行=bank|カジノ=casino|ナイトクラブ=Nightclub|プリズン=prison|リサセン=recycling center|海=sea|ビーチ=beach|レギオン=Legion|"
+"イベント=event|季節=season|季節のイベント=seasonal event|大会=tournament|レース=race|ゲーム=game|ミニゲーム=minigame|クイズ=quiz|チーム=team|主催者=organizer|司会=host|スタッフ=event staff|審判=referee|優勝者=winner|勝者=winner|敗者=loser|順位=ranking|抽選=lottery|受付=registration|集合場所=meeting place|合図=signal|運営の合図=the staff signal|開始位置=starting position|準備=preparation|途中退出=leaving early|途中参加=joining late|途中=midway|遅刻=being late|順番=order|観客=spectators|見学=spectating|"
+"参加人数=number of participants|人数=number of people|参加者数=number of participants|台数=number of vehicles|上限=limit|制限=limit|条件=condition|就業条件=eligibility requirements|期間=period|時間=time|時刻=time|日時=date and time|開始時刻=start time|終了時刻=end time|終了時間=end time|当日=the day of the event|前日=the day before|毎週=every week|毎月=every month|月曜日=Monday|火曜日=Tuesday|水曜日=Wednesday|木曜日=Thursday|金曜日=Friday|土曜日=Saturday|日曜日=Sunday|今回=this time|次回=next time|サーバー再起動=server restart|再起動=server restart|開催回=session|災害時=a disaster|"
+"処分=penalty|罰則=penalty|警告=warning|厳重注意=serious warning|無期限BAN=permanent ban|BAN=ban|BAN対象=subject to a ban|対象=target|例外=exception|異議申し立て=appeal|違反=violation|違反内容=nature of the violation|違反者=violators|責任=responsibility|トラブル=trouble|問題=problem|質問=question|相談=consultation|意見=opinion|お知らせ=announcement|更新履歴=update log|"
+"行動=action|言動=words and actions|発言=remarks|発砲=firing|射撃=shooting|警察署襲撃=police station raid|基本=basics|基本のルール=basic rules|基本ルール=basic rules|共通=common|参加条件=participation requirements|禁止事項=prohibited actions|注意事項=precautions|その他=other|内部情報=confidential information|設備=facilities|写真=photo|ペット=pet|動物=animal|子ども=child|未成年=minor|年齢=age|日本語=Japanese|英語=English|ロールプレイ=roleplay|RP=RP|ガチャ=gacha|ポイント=point|ストライキポイント=strike point|車両カラー=vehicle color|ギャングカラー=gang color|市役所=city hall|役所=city hall|婚活=matchmaking|結婚式=wedding|結婚=marriage|花火=fireworks|祭り=festival|お祭り=festival|クリスマス=Christmas|ハロウィン=Halloween|正月=New Year|年末年始=New Year holidays|夏祭り=summer festival|"
+"外部ツール=external tool|ツール=tool|外部通話アプリ=external voice-call app|ゲーム内資産=in-game assets|資産=assets|ゲーム=game|ゲーム内=in-game|所有権=ownership|身の安全=personal safety|内側=inside|外側=outside|中央=center|周辺=surrounding area|付近=vicinity|全員=everyone|誰=anyone|自分=yourself|人=person|方=person|者=person|物=thing|もの=thing|場面=situation|目的=purpose|方法=method|手順=procedure|結果=result|手=your hands|雪合戦=snowball fight|花火大会=fireworks show|チーム分け=team assignment|コース上=the course|夜=night|朝=morning|雨天=rain|雨=rain|雪=snow|水中=the water|警察官=police officer|刑務所=prison|宝石店=jewelry store|宝石=jewelry|美容室=hair salon|服屋=clothing store|家族=family|友達=friend|恋人=partner|新人=newcomer|屋根=roof|壁=wall|床=floor|階段=stairs|山=mountain|川=river|森=forest|公園=park|学校=school|港=port|駅=station|電車=train|地下鉄=subway|トンネル=tunnel|高速道路=highway|歩道=sidewalk|交差点=intersection|信号=traffic light|ヘルメット=helmet|花束=bouquet|ケーキ=cake|ルール説明=rule explanation|開会式=opening ceremony|表彰式=award ceremony|決勝=final|予選=preliminary round|試合=match|得点=score|反則=foul|延長戦=overtime|合言葉=password|連絡先=contact information|締め切り=deadline|締切=deadline|銀行強盗=bank robbery|雪玉=snowball|ピック=pickup|エスコート=escorting|ボスバッグ=boss bag|メインゲート=main gate|ユニオン=Union Depository|ユニオン強盗=Union Depository Robbery|パレト銀行=Paleto Bank|メイズバンク銀行=Maze Bank|ボブキャット=Bobcat|カジノ強盗=Casino Robbery|パシフィック強盗=Pacific Standard Robbery|カヨペリコ強盗=Cayo Perico Robbery|アーティファクト強盗=Artifact Robbery|金庫強盗=Vault Robbery|客船強盗=Cruise Ship Robbery|オイルリグ=Oil Rig|フリーカ=Fleeca|飛行機墜落=Plane Crash|スタンスキット=stance kit|プッシュトゥトーク=push-to-talk|レーザー=laser|ナルコス=Narcos|プッシャー=Pusher|リーダー=leader|サブリーダー=sub-leader|メンバーリスト=member list|グループ=group|スタジアム=stadium|サーキット=circuit|コース=course|ゴール=finish line|スタート=start|ルーレット=roulette|チップ=chip|ダンス=dance|ライブ=live show|ステージ=stage|パーティー=party|パーティ=party|プレゼント=present|テント=tent|ホテル=hotel|オークション=auction|出品者=seller|落札者=winning bidder|入札者=bidder|購入者=buyer|販売者=seller|客=customer|お客様=customer|店員=shop staff|店長=shop manager|社長=company president|社員=employee|弁護士=lawyer|裁判=trial|裁判官=judge|記者=reporter|税金=tax|家賃=rent|保険=insurance|免許=license|身分証=ID card|影響=effect|意図=intention|悪意=malice|冷静=calm";
/* 動詞: 日本語=原形[,名詞の形[,ing[,過去分詞]]] */
var SAHEN="使用=use|利用=use|禁止=prohibit|許可=allow|参加=participate in,participation|不参加=skip|再参加=rejoin|退出=leave|退場=leave|入場=enter,entry|脱退=leave|加入=join|所属=belong to,membership|設立=establish,establishment|解散=disband|募集=recruit,recruitment|応募=apply for,application|申請=apply for,application|申し込み=apply for,application|申告=report|報告=report|連絡=contact|事前に連絡=contact in advance|通報=report|相談=consult|確認=check|提出=submit,submission|提示=present|記載=state|記入=fill in|登録=register,registration|購入=buy,purchase|販売=sell,sale|売買=trade|転売=resell|譲渡=transfer|交換=exchange|貸し借り=lend or borrow|返却=return|返金=refund|支給=provide|配布=distribute|没収=confiscate|押収=confiscate|請求=charge|支払い=pay,payment|補填=compensate,compensation|移動=move|搬送=transport|護送=transport|運転=drive|駐車=park|飛行=fly|走行=drive|停車=stop|乗車=get in|降車=get out|追跡=chase|逃走=flee,escape|待機=wait|集合=gather|解放=release|確保=secure|攻撃=attack|妨害=obstruct,obstruction|襲撃=raid|防衛=defend,defense|介入=intervene,intervention|救助=rescue|救助要請=request rescue,rescue request|蘇生=revive,revival|治療=treat,treatment|手術=operate on,surgery|逮捕=arrest|強制逮捕=forcibly arrest,forced arrest|出頭=report to PD|投降=surrender|窃盗=steal,theft|採取=collect|製造=produce,production|回収=collect|納品=deliver,delivery|受注=accept a job,accepting a job|発砲=fire,firing|射撃=shoot,shooting|所持=carry|携帯=carry|着用=wear|装備=equip|変更=change|改変=modify|修理=repair|給油=refuel|カスタム=customize,customization|破壊=destroy,destruction|爆破=blow up|設置=place|配置=place|撤去=remove|開催=hold|実施=carry out|開始=start|終了=end|中断=stop|中止=cancel,cancellation|延期=postpone|再開=resume|継続=continue|完了=complete,completion|出勤=clock in|退勤=clock out|就職=take a job,employment|転職=change jobs|降格=demote,demotion|昇格=promote,promotion|解雇=dismiss,dismissal|録画=record|配信=stream|撮影=take photos of,photography|公開=publish|共有=share|宣伝=advertise,advertising|勧誘=solicit,solicitation|投稿=post|視聴=watch|ログイン=log in|ログアウト=log out|接続=connect,connection|会話=talk|通話=call|挙手=raise your hand|謝罪=apologize,apology|協力=cooperate,cooperation|尊重=respect|強制=force|悪用=exploit,exploitation|違反=violate,violation|対応=respond,response|判断=decide,decision|決定=decide,decision|変装=disguise yourself,disguise|拉致=kidnap,kidnapping|殺害=kill|脅迫=threaten,threat|説明=explain,explanation|案内=guide,guidance|予約=reserve,reservation|招待=invite,invitation|選択=choose,choice|優先=prioritize,priority|厳守=strictly follow|遵守=follow|注意=be careful,caution|用意=prepare|準備=prepare,preparation|持参=bring|持ち込み=bring in|持ち出し=take out|立ち入り=enter,entry|ジャンプ=jump|ダウン=go down|撤退=withdraw,withdrawal|収束=conclude,conclusion|投票=vote|対戦=play against|交代=switch|入れ替え=swap|乱入=barge in|待ち伏せ=ambush|放置=leave unattended|占拠=occupy,occupation|独占=monopolize,monopoly|練習=practice|発言=speak|質問=ask,question|意図=intend|遅刻=be late,being late|発覚=be discovered,discovery|出品=list,listing|入札=bid on,bidding|落札=win,winning bid|契約=sign a contract,contract|休業=close,closure|営業=open for business,business operations|操作=operate,operation|干渉=interfere with,interference|除外=exclude,exclusion|失格=be disqualified,disqualification|参拝=visit|訪問=visit|来店=visit|警戒=be alert,vigilance|外出=go out|変更する場合=change|仮装=dress up in costume,costumes|人質化=take hostage|巡回=patrol|検問=set up a checkpoint,checkpoint|職務質問=stop and question|尋問=interrogate|取引=trade|仲裁=mediate|司会進行=host|応援=cheer for|表彰=award|発表=announce,announcement|撮影会=hold a photo session,photo session|録音=record|掃除=clean";
/* それ以外の動詞: 語幹の書き方=原形(活用は下の表で) 型: う/く/す/つ/ぬ/む/る(五段), 1(一段) */
var VERBS="行う:行:う=carry out|行なう:行な:う=carry out|使う:使:う=use|従う:従:う=follow|支払う:支払:う=pay|払う:払:う=pay|買う:買:う=buy|もらう:もら:う=receive|貰う:貰:う=receive|拾う:拾:う=pick up|奪う:奪:う=take|追う:追:う=chase|会う:会:う=meet|言う:言:う=say|誘う:誘:う=invite|話し合う:話し合:う=discuss|撃ち合う:撃ち合:う=have a shootout|行く:行:く=go to|書く:書:く=write|聞く:聞:く=ask|置く:置:く=put|開く:開:く=open|除く:除:く=exclude|引く:引:く=draw|歩く:歩:く=walk|動く:動:く=move|渡す:渡:す=hand over|出す:出:す=take out|話す:話:す=talk|返す:返:す=return|倒す:倒:す=defeat|壊す:壊:す=break|隠す:隠:す=hide|消す:消:す=turn off|貸す:貸:す=lend|指す:指:す=point to|待つ:待:つ=wait|持つ:持:つ=carry|撃つ:撃:つ=shoot|勝つ:勝:つ=win|打つ:打:つ=hit|呼ぶ:呼:ぶ=call|運ぶ:運:ぶ=carry|選ぶ:選:ぶ=choose|遊ぶ:遊:ぶ=play|飛ぶ:飛:ぶ=fly|並ぶ:並:ぶ=line up|叫ぶ:叫:ぶ=shout|読む:読:む=read|盗む:盗:む=steal|頼む:頼:む=ask|乗る:乗:る=get in|降りる:降り:1=get out|戻る:戻:る=return|入る:入:る=enter|守る:守:る=follow|殴る:殴:る=punch|送る:送:る=send|取る:取:る=take|売る:売:る=sell|作る:作:る=make|登る:登:る=climb|走る:走:る=run|座る:座:る=sit|触る:触:る=touch|断る:断:る=refuse|残る:残:る=remain|譲る:譲:る=give|終わる:終わ:る=end|決まる:決ま:る=be decided|集まる:集ま:る=gather|止まる:止ま:る=stop|始まる:始ま:る=start|受け取る:受け取:る=receive|煽る:煽:る=taunt|騙る:騙:る=impersonate|破る:破:る=break|切る:切:る=turn off|付ける:付け:1=put on|つける:つけ:1=put on|着ける:着け:1=wear|着る:着:1=wear|脱ぐ:脱:ぐ=take off|急ぐ:急:ぐ=hurry|止める:止め:1=stop|やめる:やめ:1=stop|始める:始め:1=start|決める:決め:1=decide|集める:集め:1=collect|見る:見:1=watch|見せる:見せ:1=show|離れる:離れ:1=leave|外れる:外れ:1=leave|逃げる:逃げ:1=run away|投げる:投げ:1=throw|捨てる:捨て:1=throw away|開ける:開け:1=open|閉める:閉め:1=close|入れる:入れ:1=put in|伝える:伝え:1=tell|教える:教え:1=tell|答える:答え:1=answer|助ける:助け:1=help|受ける:受け:1=receive|避ける:避け:1=avoid|変える:変え:1=change|超える:超え:1=exceed|負ける:負け:1=lose|出る:出:1=leave|含む:含:む=include|外す:外:す=remove|押す:押:す=press|試す:試:す=try|探す:探:す=look for|直す:直:す=fix|起こす:起こ:す=cause|及ぼす:及ぼ:す=cause|求める:求め:1=ask for|続ける:続け:1=continue|揃える:揃え:1=match|そろえる:そろえ:1=match|届ける:届け:1=deliver|借りる:借り:1=borrow|控える:控え:1=refrain from|楽しむ:楽し:む=enjoy|踊る:踊:る=dance|歌う:歌:う=sing|向ける:向け:1=point|挙げる:挙げ:1=raise|上げる:上げ:1=raise|下げる:下げ:1=lower|下ろす:下ろ:す=lower|吐く:吐:く=use|配る:配:る=hand out|騒ぐ:騒:ぐ=make noise|並べる:並べ:1=line up|認める:認め:1=allow|設ける:設け:1=set up|ぶつける:ぶつけ:1=crash|ぶつかる:ぶつか:る=crash into|名乗る:名乗:る=identify yourself as|装う:装:う=pretend to be|近づく:近づ:く=approach|近付く:近付:く=approach|停める:停め:1=park|連れる:連れ:1=bring along|狙う:狙:う=target|しまう:しま:う=put away|なりすます:なりすま:す=impersonate|泳ぐ:泳:ぐ=swim|騙す:騙:す=deceive|だます:だま:す=deceive|脅す:脅:す=threaten|襲う:襲:う=attack|邪魔する:邪魔し:1=disturb|かける:かけ:1=put on|越える:越え:1=cross|渡る:渡:る=cross|曲がる:曲が:る=turn|数える:数え:1=count|隠れる:隠れ:1=hide|眠る:眠:る=sleep|食べる:食べ:1=eat|飲む:飲:む=drink|吸う:吸:う=smoke";
/* 言い切る前に置くことば・飾ることば */
var ADV="必ず=always|絶対に=under any circumstances|事前に=in advance|すぐに=immediately|すぐ=immediately|速やかに=promptly|意図的に=intentionally|意図的な=intentional|故意に=intentionally|無断で=without permission|運営に無断で=without staff permission|許可なく=without permission|運営の許可なく=without staff permission|本人の許可なく=without the person's permission|事前の連絡なしに=without advance notice|警告なしで=without warning|無警告で=without warning|理由なく=without reason|正当な理由なく=without a valid reason|自由な=free|赤い=red|青い=blue|白い=white|黒い=black|何度も=repeatedly|繰り返し=repeatedly|無断=unauthorized|無理やり=forcibly|勝手に=without permission|自由に=freely|無料で=for free|無料の=free|無料=free|一度=once|もう一度=again|再度=again|直接=directly|静かに=quietly|冷静に=calmly|正直に=honestly|安全に=safely|できるだけ=as much as possible|原則=in principle|原則として=in principle|一切=at all|一緒に=together|同時に=at the same time|出勤中=while on duty|出勤中に=while on duty|出勤中の=on-duty|退勤中=while off duty|退勤中に=while off duty|退勤中の=off-duty|早めに=early|先に=first|最後に=last|最初に=first|常に=always|過度な=excessive|過度に=excessively|危険な=dangerous|不適切な=inappropriate|不快な=unpleasant|悪質な=malicious|特別な=special|新しい=new|同じ=the same|別の=another|他の=other|すべての=all|全ての=all|全=all|各=each|最大=up to|最低=at least|約=about|特定の=specific|必要な=necessary|有利な=advantageous|派手な=flashy|大きな=large|小さな=small|個人的な=personal|正式な=official|公式=official|複数の=multiple|複数=multiple|毎回=every time|順番に=in order|その=that|この=this";
var COUNT="人=person,people|名=person,people|台=vehicle,vehicles|個=,|本=,|発=round,rounds|体=character,characters|枚=sheet,sheets|回=time,times|組=group,groups|匹=animal,animals|種類=type,types|分間=minute,minutes|分=minute,minutes|秒間=second,seconds|秒=second,seconds|時間=hour,hours|日間=day,days|日=day,days|週間=week,weeks|か月=month,months|ヶ月=month,months|カ月=month,months|年間=year,years|年=year,years|歳=years old,years old|円=yen|万円=man|億円=oku|億=okun|万=mann|pt=pt,pt|ポイント=point,points|倍=times,times|位=place|か所=place,places|箇所=place,places|つ=,|メートル=meter,meters|m=m,m|km=km,km|%=%,%|％=%,%";
var IRR={"take":["taking","taken"],"get in":["getting in","gotten in"],"get out":["getting out","gotten out"],"be decided":["being decided","decided"],"be late":["being late","late"],"be discovered":["being discovered","discovered"],"be disqualified":["being disqualified","disqualified"],"be alert":["being alert","alert"],"accept a job":["accepting a job","accepted"],"make noise":["making noise","made noise"],"win":["winning","won"],"set up":["setting up","set up"],"list":["listing","listed"],"bid on":["bidding on","bid on"],"swim":["swimming","swum"],"eat":["eating","eaten"],"drink":["drinking","drunk"],"sleep":["sleeping","slept"],"hide":["hiding","hidden"],"stop and question":["stopping and questioning","stopped and questioned"],"dress up in costume":["dressing up in costume","dressed up"],"set up a checkpoint":["setting up a checkpoint","set up"],"bring along":["bringing along","brought along"],"put away":["putting away","put away"],"be careful":["being careful","careful"],"write":["writing","written"],"put":["putting","put"],"put on":["putting on","put on"],"put in":["putting in","put in"],"run":["running","run"],"run away":["running away","run away"],"sit":["sitting","sat"],"stop":["stopping","stopped"],"hit":["hitting","hit"],"win":["winning","won"],"shoot":["shooting","shot"],"steal":["stealing","stolen"],"sell":["selling","sold"],"resell":["reselling","resold"],"buy":["buying","bought"],"pay":["paying","paid"],"say":["saying","said"],"make":["making","made"],"break":["breaking","broken"],"hide":["hiding","hidden"],"give":["giving","given"],"go to":["going to","gone to"],"go down":["going down","downed"],"leave":["leaving","left"],"leave unattended":["leaving unattended","left unattended"],"tell":["telling","told"],"wear":["wearing","worn"],"throw":["throwing","thrown"],"throw away":["throwing away","thrown away"],"take out":["taking out","taken out"],"take off":["taking off","taken off"],"take a job":["taking a job","taken a job"],"take photos of":["taking photos of","photographed"],"drive":["driving","driven"],"fly":["flying","flown"],"flee":["fleeing","fled"],"hold":["holding","held"],"draw":["drawing","drawn"],"lose":["losing","lost"],"swap":["swapping","swapped"],"submit":["submitting","submitted"],"kidnap":["kidnapping","kidnapped"],"bring":["bringing","brought"],"bring in":["bringing in","brought in"],"meet":["meeting","met"],"log in":["logging in","logged in"],"log out":["logging out","logged out"],"send":["sending","sent"],"lend":["lending","lent"],"lend or borrow":["lending or borrowing","lent or borrowed"],"have a shootout":["having a shootout","had a shootout"],"sing":["singing","sung"],"read":["reading","read"],"speak":["speaking","spoken"],"apply for":["applying for","applied for"],"modify":["modifying","modified"],"carry":["carrying","carried"],"carry out":["carrying out","carried out"],"occupy":["occupying","occupied"],"refer":["referring","referred"],"choose":["choosing","chosen"],"disguise yourself":["disguising yourself","disguised"],"raise your hand":["raising your hand","raised"],"blow up":["blowing up","blown up"],"try":["trying","tried"],"transfer":["transferring","transferred"]};
function inflect(b,k){if(IRR[b])return IRR[b][k];var w=b.split(" "),h=w[0],r=w.slice(1).join(" ");
  if(IRR[h])h=IRR[h][k];else if(k===0)h=/[^e]e$/.test(h)?h.slice(0,-1)+"ing":h+"ing";else h=/e$/.test(h)?h+"d":/[^aeiou]y$/.test(h)?h.slice(0,-1)+"ied":h+"ed";
  return r?h+" "+r:h;}
function third(b){var w=b.split(" ");w[0]=w[0]==="be"?"is":w[0]==="have"?"has":/(s|sh|ch|x|o)$/.test(w[0])?w[0]+"es":/[^aeiou]y$/.test(w[0])?w[0].slice(0,-1)+"ies":w[0]+"s";return w.join(" ");}

/* ---------- 辞書を引く準備 ---------- */
var DICT={},MAX=1;
function put(ja,t){if(!DICT[ja]||t.k==="v"||t.k==="p")DICT[ja]=t;if(ja.length>MAX)MAX=ja.length;}
NOUNS.split("|").forEach(function(x){var i=x.indexOf("=");if(i>0)put(x.slice(0,i),{k:"n",en:x.slice(i+1)});});
ADV.split("|").forEach(function(x){var p=x.split("=");put(p[0],{k:/(な|の|い(?!に)|同じ|別|他|全|各|最大|最低|約|複数|公式|無料|無断)$/.test(p[0])?"a":"d",en:p[1]});});
var FORMS={ // 活用の語尾 → [種類]
 plain:"plain",ta:"past",te:"te",nai:"neg",nakatta:"neg",masu:"plain",masen:"neg",stem:"stem",pas:"pas",pasta:"pas",can:"can",cannot:"cannot"};
function forms(stem,r){ // r: {u,i,a,te,ta,e,pas}
  var o={};function add(s,f){s.split(",").forEach(function(x){o[stem+x]=f;});}
  add(r.u,"plain");add(r.i+"ます","plain");add(r.te+"いる,"+r.te+"います,"+r.te+"いた","cont");add(r.te+"いない,"+r.te+"いません","neg");
  add(r.ta+","+r.i+"ました","past");add(r.te,"te");add(r.a+"ない,"+r.i+"ません,"+r.a+"ず,"+r.a+"ないで,"+r.a+"ずに","neg");
  add(r.pas+"る,"+r.pas+"ます,"+r.pas+"た,"+r.pas+"ている,"+r.pas+"ました","pas");add(r.pas+"て","paste");add(r.e+"る,"+r.e+"ます","can");add(r.e+"ない,"+r.e+"ません","cannot");
  add(r.i+"ながら","while");add(r.te+"から","after");add(r.te+"もらう,"+r.te+"いただく","plain");add(r.te+"ください,"+r.i+"ましょう","req");add(r.a+"ないでください","nreq");add(r.te+"はいけない,"+r.te+"はならない,"+r.te+"はいけません,"+r.te+"はなりません","nreq");
  return o;}
var ROW={う:["い","わ","って","った","え"],く:["き","か","いて","いた","け"],ぐ:["ぎ","が","いで","いだ","げ"],す:["し","さ","して","した","せ"],つ:["ち","た","って","った","て"],ぶ:["び","ば","んで","んだ","べ"],む:["み","ま","んで","んだ","め"],る:["り","ら","って","った","れ"]};
VERBS.split("|").forEach(function(x){var p=x.split("="),q=p[0].split(":"),stem=q[1],t=q[2],en=p[1],r;
  if(t==="1")r={u:"る",i:"",a:"",te:"て",ta:"た",e:"られ",pas:"られ"};
  else{var w=ROW[t];r={u:t,i:w[0],a:w[1],te:w[2],ta:w[3],e:w[4],pas:w[1]+"れ"};if(q[0]==="行く"){r.te="って";r.ta="った";}}
  var f=forms(stem,r);Object.keys(f).forEach(function(k){if(k.length>1&&!(DICT[k]&&DICT[k].k!=="v"&&f[k]==="stem"))put(k,{k:"v",b:en,f:f[k]});});});
SAHEN.split("|").forEach(function(x){var i=x.indexOf("="),ja=x.slice(0,i),e=x.slice(i+1).split(","),b=e[0],noun=e[1]||inflect(b,0);
  var f=forms(ja,{u:"する",i:"し",a:"し",te:"して",ta:"した",e:"でき",pas:"され"});Object.keys(f).forEach(function(k){put(k,{k:"v",b:b,f:f[k]});});
  ["を行う","を行なう","をする","を行った","をした"].forEach(function(s){put(ja+s,{k:"v",b:b,f:/た$/.test(s)?"past":"plain"});});
  put(ja+"可能な",{k:"a",en:"available for "+noun});
  var old=DICT[ja];DICT[ja]={k:"n",en:old&&old.k==="n"?old.en:noun,b:b,g:inflect(b,0)};if(ja.length>MAX)MAX=ja.length;});
["こと=NOM","行為=NOM","の=no"].forEach(function(x){var p=x.split("=");DICT[p[0]]={k:p[1]==="no"?"p":"f",en:p[1],p:p[0]};});
"は,が,を,に,へ,で,と,も,から,まで,より,や,・,、,および,及び,または,又は,もしくは,として,によって,により,による,について,に関する,に対する,に対して,における,での,への,からの,までの,との,には,では,とは,へは,にも,でも,など,などの,等,等の,以上,以上の,以下,以下の,未満,未満の,以内,以内に,以内の,以外,以外の,以外で,以外は,のみ,だけ,中,中の,中に,中は,後,後の,後に,後は,前,前の,前に,前は,内,内で,内に,内の,外,外で,外の,ごと,ごとに,につき,間,用,側,さん,達,たち,時,時の,時に,時は,場合,場合は,場合の,際,際は,際に,状態で,ため,ために,までに,なし,なしで,なしの,あり,ありの".split(",").forEach(function(p){if(!DICT[p]||DICT[p].k!=="n")DICT[p]={k:"p",p:p};});
var CN={};COUNT.split("|").forEach(function(x){var i=x.indexOf("=");CN[x.slice(0,i)]=x.slice(i+1);});
var CKEYS=Object.keys(CN).sort(function(a,b){return b.length-a.length;});

/* ---------- ことばに区切る ---------- */
function money(n){return "¥"+Math.round(n).toLocaleString("en-US");}
function tok(s){var out=[],i=0,m,j,t;
  while(i<s.length){var rest=s.slice(i);
    if((m=/^(AM|PM|am|pm)?(\d{1,2})[:：](\d\d)/.exec(rest))){out.push({k:"n",en:m[2]+":"+m[3]+(m[1]?" "+m[1].toLowerCase()[0]+".m.":""),time:1});i+=m[0].length;continue;}
    if((m=/^(\d{1,2})月(\d{1,2})日/.exec(rest))){out.push({k:"n",en:["January","February","March","April","May","June","July","August","September","October","November","December"][m[1]-1]+" "+m[2],time:1});i+=m[0].length;continue;}
    if((m=/^(毎週|毎月)?(?:(月|火|水|木|金|土|日)曜日?)の?/.exec(rest))){out.push({k:"n",en:(m[1]?"every ":"")+DICT[m[2]+"曜日"].en,time:2});i+=m[0].length;continue;}
    if((m=/^(\d{1,2})時(?!間)(\d{1,2}分|半)?/.exec(rest))){out.push({k:"n",en:m[1]+":"+(m[2]==="半"?"30":m[2]?("0"+parseInt(m[2],10)).slice(-2):"00"),time:1});i+=m[0].length;continue;}
    if((m=/^\d[\d,，]*(\.\d+)?/.exec(rest))){var n=parseFloat(m[0].replace(/[,，]/g,"")),c="",e;i+=m[0].length;rest=s.slice(i);
      for(j=0;j<CKEYS.length;j++)if(rest.indexOf(CKEYS[j])===0){c=CKEYS[j];break;}i+=c.length;var v=CN[c];
      if((m=/^(〜|~|～|-)(\d+)/.exec(rest))){i+=m[0].length;rest=s.slice(i);for(j=0;j<CKEYS.length;j++)if(rest.indexOf(CKEYS[j])===0){c=CKEYS[j];break;}i+=c.length;v=CN[c]||",";out.push({k:"n",num:1,en:n+" to "+m[2]+(v.split(",")[1]?" "+v.split(",")[1]:"")});continue;}
      if(c==="円")e=money(n);else if(c==="万円"||c==="万")e=c==="万"?(n*1e4).toLocaleString("en-US"):money(n*1e4);else if(c==="億円"||c==="億")e=c==="億"?(n*1e8).toLocaleString("en-US"):money(n*1e8);
      else if(c==="位")e=n+(n%10===1&&n!==11?"st":n%10===2&&n!==12?"nd":n%10===3&&n!==13?"rd":"th")+" place";
      else if(!c)e=String(n);else{v=v.split(",");e=n+(c==="%"||c==="％"?"%":v[n===1?0:1]?" "+v[n===1?0:1]:"");}
      out.push({k:"n",num:1,en:e});continue;}
    if((m=/^[A-Za-z\/][A-Za-z0-9_.'’+#@\/ -]*/.exec(rest))){t=m[0].replace(/\s+$/,"");for(j=t.length;j>1;j--)if(DICT[rest.slice(0,j)])break;
      /* 「PDヘリ」のように英字で始まる用語を先に引く */
      for(j=Math.min(MAX,rest.length);j>t.length;j--)if(DICT[rest.slice(0,j)])break;
      if(j>t.length){t=rest.slice(0,j);out.push(Object.assign({ja:t},DICT[t]));}else out.push({k:"n",en:DICT[t]&&DICT[t].en||t,ja:t});i+=t.length;continue;}
    if((m=/^[「『“"]([^」』”"]*)[」』”"]/.exec(rest))){var q=nounPhrase(m[1]);out.push({k:"n",en:"“"+(q||m[1])+"”"});i+=m[0].length;continue;}
    var kat=(/^[ァ-ヴー]+/.exec(rest)||[""])[0];
    for(j=Math.min(MAX,rest.length);j>0;j--){t=rest.slice(0,j);if(DICT[t]&&!(kat&&j<kat.length&&j<3))break;}
    if(j>0){out.push(Object.assign({ja:t},DICT[t]));i+=j;continue;}
    if(kat.length>1){out.push({k:"x",en:kat,ja:kat});i+=kat.length;continue;}
    if(/^[\s　]/.test(rest)){i++;continue;}
    out.push({k:"x",en:rest[0],ja:rest[0]});i++;}
  return out;}

/* ---------- 名詞のまとまりと動詞のまとまりを組み立てる ---------- */
function plural(e){if(/^(a|an|the|all|each|another|every|up to|at least|\d|¥|“|other )/i.test(e)&&!/^(all|other) /.test(e))return e;var w=/(\S+)$/.exec(e)[1];
  if(/^[A-Z]{2,}$/.test(w)||/(s|ing|goods|people|staff|money|cash|evidence|language|behavior|equipment|information|permission|ammunition|food|combat|harassment|discrimination|corruption|parkour|radio|EMS|PD|audio|trouble|ownership|attire|audio|area|time|city|side|defamation|time|safety|participation|entry|membership|compensation|customization|photography|fireworks|registration|the event|anyone|everyone|yourself|person|early|late|by|under|above|below|etc\.|Raiding|discovery|Pass|BAN|fee|price|cost|rent|insurance|your hands|damage|number of .*|theft|erty|ation|sion|out|ry of|escape|use|entry|parkour|driving|sound|flight|swap)$/i.test(w))return /shootout$/.test(e)?e+"s":/robbery$/i.test(e)?e.replace(/y$/,"ies"):e.replace(/\bperson$/,"people");
  return e.replace(/(\S+)$/,function(x){return /[^aeiou]y$/.test(x)?x.slice(0,-1)+"ies":/(s|sh|ch|x)$/.test(x)?x+"es":/fe$/.test(x)?x.slice(0,-2)+"ves":x+"s";});}
var PREP={に:"to",へ:"to",には:"to",へは:"to",にも:"to",で:"in",では:"in",でも:"in",から:"from",まで:"until",までに:"by",より:"than",と:"with",として:"as",によって:"by",により:"due to",について:"about",に対して:"toward"};
var ATTR={での:"in",への:"to",からの:"from",までの:"until",との:"with",による:"by",に関する:"about",に対する:"toward",における:"in"};
var TOOL=/(weapon|gun|knife|grenade|launcher|rifle|explosive|radio|phone|ticket|vehicle|car|helicopter|motorcycle|boat|key|mod|tool|account|emote|sliding|parkour|cheat|voice|app|clip|image|\/\w+)s?$/i;
function isPlaceVerb(b){return /^(go to|return|move|transport|bring|deliver|send|report|contact|submit|hand over|tell|talk|transfer|give|show|sell|lend|connect|cause|speak|ask|escape|flee|present|share|run away|explain|point)$/.test(b);}
function vp(args,v,mode){var subj="",obj="",pre=[],adv=[],b=v.b,neg=v.f==="neg"||v.f==="cannot"||v.f==="nreq",direct="";
  args.forEach(function(a){if(a.d){adv.push(a.en);return;}
    if(a.p==="は"||a.p==="が"||a.p==="も"){if(subj&&!obj)obj=a.en;else subj=a.en;return;}
    if(a.p==="を"){obj=a.en;return;}
    var pr=PREP[a.p]||"";
    if(a.time&&/^every /.test(a.en))a={en:a.en.replace(/ (\d.*)$/,a.p==="から"?" from $1":a.p==="まで"?" until $1":" at $1"),p:"",time:2};if(a.time===2)pr="";else if(a.time)pr={に:"at",から:"from",まで:"until",までに:"by",より:"than",で:"at"}[a.p]||"at";
    else if(/^(に|へ|には)$/.test(a.p)&&/ (to|in|for)$|^(enter|leave|join|follow|contact|violate|prioritize|participate in|get in|get out|climb|approach|impersonate|visit|attack|threaten|crash into|cross)$/.test(b)&&!obj){direct=a.en;return;}
    else if(/^に/.test(a.p))pr=isPlaceVerb(b)?"to":/^(place|put|put in|wait|gather|park|sit|line up|hide|stop)$/.test(b)?"in":"to";
    else if(a.p==="から"&&/^(ticket|form|channel|forum)s?$/.test(a.en))pr="through";
    else if(/^で/.test(a.p)&&/^(vehicles?|cars?|helicopters?|boats?|motorcycles?)$/.test(a.en)&&/^(enter|move|participate in|go to|leave|flee|escape|participation)$/.test(b))pr="by";
    else if(/^で/.test(a.p))pr=TOOL.test(a.en)&&!/scene|vicinity/.test(a.en)?"with":/^(vicinity|scene|the scene|meeting place|entrance|exit|gas station|airport|venue|event venue|hospital|helipad|shop|.* (shop|store|station|venue|place))s?$/.test(a.en)?"at":"in";
    pre.push((pr+" "+a.en).trim());});
  if(direct)obj=direct;if(!obj&&/ (for|to|in|of|from)$/.test(b)&&!/^(get|log|put|bring|clock|barge|fill)/.test(b))b=b.replace(/ (for|to|in|of|from)$/,"");
  if(obj&&b==="contact"&&pre.some(function(x){return /^to /.test(x);})){b="report";}
  var split=/^(turn off|take off|put on|take out|hand over|pick up|throw away|bring in)$/.test(b),tail=(obj?" "+obj:"")+(pre.length?" "+pre.join(" "):""),av=adv.filter(function(x){return /^(in advance|immediately|promptly|without( staff| the person's| a valid)? (permission|reason|warning)|while (?:on|off) duty|without advance notice|for free|early|once|again|together|at the same time|first|last|as much as possible|every time|in order|under any circumstances)$/.test(x);}),fr=adv.filter(function(x){return av.indexOf(x)<0;});
  tail+=av.length?" "+av.join(" "):"";var head=fr.length?fr.join(" ")+" ":"";
  if(v.f==="pas"||v.f==="paste"){if(mode==="ger")return (neg?"not ":"")+"being "+inflect(b,1)+tail;if(mode==="imp")return "be "+inflect(b,1)+tail;return (subj?subj+" ":"")+(isPl(subj)?"are ":"is ")+(neg?"not ":"")+inflect(b,1)+tail;}
  if(mode==="ger")return (neg?"not ":"")+head+inflect(b,0)+tail;
  if(mode==="imp")return head+b+tail;
  if(mode==="rel"){if(v.f==="past")return (subj?subj+" ":"")+head+(/^(go down)$/.test(b)?"went down":subj||true?past(b):b)+tail;if(v.f==="cont")return (subj?subj+" is ":"are ")+head+inflect(b,0)+tail;return (subj?subj+" ":"")+(neg?"do not ":"")+(v.f==="can"?"can ":"")+head+b+tail;}
  if(/^be /.test(b)){var su=subj||(/discovered/.test(b)?"it":"you");return su+(isPl(su)?" are ":" is ")+(neg?"not ":"")+b.slice(3)+tail;}
  var s=subj||"you",pl=isPl(s);
  if(v.f==="can")return s+" can "+head+b+tail;if(v.f==="cannot")return s+" cannot "+head+b+tail;
  if(v.f==="past")return s+" "+head+past(b)+tail;if(v.f==="cont")return s+(pl?" are ":" is ")+head+inflect(b,0)+tail;
  if(neg)return s+(pl?" do":" does")+" not "+head+b+tail;return s+" "+head+(pl?b:third(b))+tail;}
var PAST={take:"took",get:"got",write:"wrote",run:"ran",steal:"stole",give:"gave",go:"went",wear:"wore",throw:"threw",drive:"drove",fly:"flew",draw:"drew",sing:"sang",speak:"spoke",choose:"chose",hide:"hid",be:"was",break:"broke",blow:"blew"};
function past(b){var w=b.split(" ");return PAST[w[0]]?[PAST[w[0]]].concat(w.slice(1)).join(" "):inflect(b,1);}
function isPl(s){return !s||/^(up to|at least) (?!1 )/.test(s)||/^you$/.test(s)||/ and |s$|people$|staff$|everyone who/.test(s.replace(/ (who|that|in|of|at|with|from|while|during|for|per|to|on|by|toward|except|within|outside|inside|other than|without|until|about|after|before) .*/,"").trim())&&!/EMS$/.test(s);}
/* 並べたことば: A、B、C */
function join(list,w){list=list.filter(Boolean);if(list.length<2)return list[0]||"";return list.slice(0,-1).join(", ")+(list.length>2?",":"")+" "+w+" "+list[list.length-1];}

/* 節を読む。結果は {t:"np"|"v", en, args, v} */
function parse(tokens){var args=[],items=[],cur=[],mods=[],rel=null,coord=[],word="and",last=null,bad=false,oth="",depth=0;
  function flat(){ // いま読んでいる名詞のまとまりを英語にする
    if(!cur.length)return null;var e="",simple=cur.length;
    cur.forEach(function(c){e+=(e&&c.en?" ":"")+c.en;});
    if(cur.length===2&&cur[0].time===2&&cur[1].time===1)e=cur[0].en+" "+cur[1].en;var c=cur[cur.length-1],o={en:e,num:cur.length===1&&c.num,time:c.time,gv:cur.length===1&&c.g?c:null,simple:simple};cur=[];return o;}
  function finish(){ // まとまりを1つ終える
    var o=flat();if(!o)return items.length?{en:join(items.splice(0),word)}:null;
    if(!o.num&&!o.time&&!/^(the |a |an |all |each |that |this )/.test(o.en)&&!o.gv)o.en=plural(o.en);
    if(o.num&&mods.max)o.en="up to "+o.en;
    if(rel){var r=rel;rel=null;var who=/(player|person|people|member|participant|citizen|criminal|offender|doctor|gang|everyone|anyone|staff|patient|supporter|winner|spectator|violator|mechanic|PD|EMS)s?$/i.test(o.en),
        hasO=r.args.some(function(a){return a.p==="を";}),hasS=r.args.some(function(a){return a.p==="が"||a.p==="は";}),intr=/^(go|participate|leave|enter|belong|fly|run|walk|stop|start|end|gather|wait|remain|be|log|clock)\b/.test(r.v.b),noun=who?plural(o.en):o.en;
      if(/^pas(te)?$/.test(r.v.f))o.en=noun+" "+vp(r.args,r.v,"imp").replace(/^be /,"");
      else if(who||hasO||(intr&&!hasS))o.en=noun+(who?" who ":" that ")+vp(r.args,r.v,"rel");
      else if(hasS)o.en=noun+" that "+vp(r.args,r.v,"fin");
      else if(r.v.f==="past"&&!r.args.length)o.en=inflect(r.v.b,1)+" "+noun;
      else if(r.v.f==="past")o.en=noun+" "+vp(r.args,{b:r.v.b,f:"pas"},"imp").replace(/^be /,"");
      else o.en=noun+" that you "+vp(r.args,r.v,"rel");}
    if(oth){o.en+=" other than "+oth;oth="";}
    if(items.length){items.push(o.en);o={en:join(items.splice(0),word)};word="and";}
    return o;}
  for(var i=0;i<tokens.length;i++){var t=tokens[i],nx=tokens[i+1];
    if(t.k==="x"){bad=true;cur.push({en:t.en});continue;}
    if(t.k==="n"){if(t.en==="exception"&&!nx){}cur.push(t);last=t;continue;}
    if(t.k==="a"){cur.push({en:t.en});continue;}
    if(t.k==="d"){if(cur.length){var z=finish();if(z)args.push({en:z.en,p:"で",time:z.time});}args.push({d:1,en:t.en});continue;}
    if(t.k==="f"){ // こと・行為: 前の動詞を「〜すること」にする
      if(rel){var g=vp(rel.args,rel.v,"ger");rel=null;if(coord.length){g=join(coord.map(function(c){return vp(c.args,c.v,"ger");}).concat(g),"and");coord=[];}cur=[{en:g,b:1,ger:1}];}
      else if(cur.length&&cur[cur.length-1].g){}else if(!cur.length)bad=true;continue;}
    if(t.k==="v"){if(cur.length||items.length){var y=finish();if(y)args.push({en:y.en,p:"を",time:y.time});}
      if(t.f==="te"||t.f==="paste"||t.f==="after"||t.f==="while"){coord.push({args:args,v:t});args=[];continue;}
      if(rel||++depth>2)bad=true;rel={args:args,v:t};args=[];continue;}
    var p=t.p;
    if(p==="の"){var l=cur[cur.length-1];if(!cur.length&&!rel)continue;
      if(l&&!l.num&&nx&&nx.k!=="p"&&cur.length===1&&/^(the person|other people|the other party|yourself|their gang|staff)$/.test(l.en)){cur=[{en:l.en==="yourself"?"your own":l.en==="other people"?"other people's":l.en+"'s"}];}
      continue;}
    if(/^(や|・|、|および|及び|または|又は|もしくは|と)$/.test(p)&&(cur.length||items.length)&&!(p==="と"&&(!nx||nx.k==="v"))&&nx){if(/または|又は|もしくは/.test(p))word="or";
      if(p==="、"&&args.length===0&&rel===null&&!cur.length)continue;var f=flat();if(f){if(!f.num&&!f.time&&!f.gv)f.en=plural(f.en);if(rel){cur=[{en:f.en,num:f.num}];f=finish();}if(f)items.push(f.en);}continue;}
    if(p==="、")continue;
    var w=null;
    if(/^(など|等)/.test(p)){var e1=finish();if(e1)cur=[{en:e1.en+", etc.",b:1}];continue;}
    if(/^以上/.test(p)){w=finish();if(w)cur=[{en:w.num?w.en.replace(/^(\d[\d,.]*)/,"$1 or more"):w.en+" or above",num:w.num,b:1}];continue;}
    if(/^以下/.test(p)){w=finish();if(w)cur=[{en:w.num?w.en.replace(/^(\d[\d,.]*)/,"$1 or fewer"):w.en+" or below",num:w.num,b:1}];continue;}
    if(/^未満/.test(p)){w=finish();if(w)cur=[{en:/years old/.test(w.en)?"people under "+parseInt(w.en,10):"less than "+w.en,num:1,b:1}];continue;}
    if(/^以内/.test(p)){w=finish();if(w)args.push({en:"within "+w.en,p:""});continue;}
    if(/^以外/.test(p)){w=finish();if(w){if(p==="以外の"&&nx){oth=w.en;}else args.push({en:"except for "+w.en,p:""});}continue;}
    if(p==="のみ"||p==="だけ"){w=finish();if(w)cur=[{en:"only "+w.en,num:w.num,b:1}];continue;}
    if(/^中/.test(p)){w=finish();if(w){w.en=w.en.replace(/^(participation|entry)$/,"participation");args.push({en:(w.gv?"while "+w.gv.g:"during "+w.en),p:""});}continue;}
    if(/^後/.test(p)){if(rel){args=[{en:"after "+vp(rel.args,rel.v,"ger"),p:""}];rel=null;}else{w=finish();if(w)args.push({en:"after "+w.en,p:""});}continue;}
    if(/^前/.test(p)){if(rel){args=[{en:"before "+vp(rel.args,rel.v,"ger"),p:""}];rel=null;}else{w=finish();if(w)args.push({en:"before "+w.en,p:""});}continue;}
    if(/^(時|際|場合)/.test(p)){if(rel){args.push({en:"when "+vp(rel.args,rel.v,"fin"),p:""});rel=null;}else{w=finish();if(w)args.push({en:"during "+w.en,p:""});}continue;}
    if(/^状態で/.test(p)){if(rel){args.push({en:"while "+vp(rel.args,rel.v,"ger"),p:""});rel=null;}else bad=true;continue;}
    if(/^内/.test(p)){w=finish();if(w){if(p==="内"&&nx&&nx.k!=="p"){args.push({en:"inside "+w.en,p:""});}else args.push({en:"inside "+w.en,p:""});}continue;}
    if(/^外/.test(p)){w=finish();if(w)args.push({en:"outside "+w.en,p:""});continue;}
    if(/^ごと/.test(p)){w=finish();if(w)args.push({en:"for each "+w.en.replace(/s$/,""),p:""});continue;}
    if(p==="につき"){w=finish();if(w)args.push({en:"per "+w.en.replace(/^1 /,"").replace(/s$/,""),p:"",per:1});continue;}
    if(/^なし/.test(p)){w=finish();if(w)args.push({en:"without "+w.en,p:""});continue;}
    if(/^あり/.test(p)){w=finish();if(w)args.push({en:"with "+w.en,p:""});continue;}
    if(/^ため/.test(p)){if(rel){args.push({en:"to "+vp(rel.args,rel.v,"imp"),p:""});rel=null;}else{w=finish();if(w)args.push({en:"for "+w.en,p:""});}continue;}
    if(/^(間|用|側|さん|達|たち)$/.test(p)){continue;}
    if(ATTR[p]){w=finish();if(w){args.push({en:ATTR[p]+" "+w.en,p:""});}continue;}
    if(p==="まで"&&cur.length&&cur[cur.length-1].num){w=finish();if(w)cur=[{en:/^\d+ to/.test(w.en)?w.en:"up to "+w.en,num:1,b:1}];continue;}
    if(rel&&!cur.length&&(p==="まで"||p==="から")){args.push({en:(p==="まで"?"until ":"after ")+vp(rel.args,rel.v,p==="まで"?"fin":"ger"),p:""});rel=null;continue;}
    w=finish();if(w)args.push({en:w.en,p:p,time:w.time,num:w.num});else if(!args.length&&!rel)bad=true;}
  var o=finish();if(args.length>4||args.filter(function(a){return a.p==="を";}).length>1||args.filter(function(a){return a.p==="は";}).length>1||oth)bad=true;return {np:o?o.en:null,num:o&&o.num,gv:o&&o.gv,args:args,v:!o&&rel?rel:null,coord:coord,bad:bad||(!!rel&&!!o&&false)};}
function argText(args){return args.map(function(a){return a.d?a.en:((a.p&&PREP[a.p]?(a.time?"at":PREP[a.p]):"")+" "+a.en).trim();}).filter(Boolean).join(" ");}
/* 名詞としての英語(「〜すること」も含む)。topic を取り出すときは主語だけ返す */
function asNoun(s){s=s.replace(/^[、\s　]+|[、\s　]+$/g,"");if(!s)return null;var r=parse(tok(s));if(r.bad)return null;
  if(r.v){var g=vp(r.v.args.concat(r.args),r.v.v,"ger");return join(r.coord.map(function(c){return vp(c.args,c.v,"ger");}).concat(g),"and");}
  if(r.np){ // 「武器の使用」「車での移動」: 動きの名詞は、前のことばを目的語にする
    var pre=argText(r.args.filter(function(a){return a.p!=="は"&&a.p!=="が"&&a.p!=="を";})),ob=r.args.filter(function(a){return a.p==="を";})[0],su=r.args.filter(function(a){return a.p==="は"||a.p==="が";})[0];
    var e=r.np;if(ob){if(!r.gv)return null;e=r.gv.g+" "+ob.en;}if(su)return null;
    if(r.coord.length)e=join(r.coord.map(function(c){return vp(c.args,c.v,"ger");}).concat(e),"and");
    return (e+(pre?" "+pre:"")).trim();}
  return r.args.length?argText(r.args):null;}
/* 「武器の使用」→ using weapons */
function nounPhrase(s){var m;
  if((m=/^(.+?)(の|を)([^のをはが、]+)$/.exec(s))){var d=DICT[m[3]];if(d&&d.k==="n"&&d.g){var a=asNoun(m[1]);if(a)return PEOPLE.test(a)?(d.en===d.g?d.g:d.en)+" by "+a:d.g+" "+a;}}
  return asNoun(s);}
function cap(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s;}
function be(s){return /^(not )?\S*ing\b/.test(s)||!isPl(s)?"is":"are";}

/* ---------- 文を組み立てる ---------- */
function clauseFin(s){ // 「〜場合」「〜時」の中身
  s=s.replace(/^[、\s]+|[、\s]+$/g,"");var h=/^(.+?)[がの](ある|あった|いる)$/.exec(s);if(h){var ha=nounPhrase(h[1]);return ha?(PEOPLE.test(ha)?"there are ":"you have ")+ha:null;}
  if(h=/^(.+?)[がの](ない|いない)$/.exec(s)){ha=nounPhrase(h[1]);return ha?"there is no "+ha:null;}
  var r=parse(tok(s));if(r.bad)return null;
  if(r.v){var g=vp(r.v.args.concat(r.args),r.v.v,"fin");return join(r.coord.map(function(c){return vp(c.args,c.v,"fin");}).concat(g),"and");}return null;}
function core(s){var m,a,b,neg;s=s.replace(/を人質に(する|取る|とる|して|した)/g,function(x,v){return "を人質化"+{する:"する",取る:"する",とる:"する",して:"して",した:"した"}[v];}).replace(/に入れない$/,"に入場できない").replace(/([^\d])1(人|日|チーム|ギャング|回|台|店舗|犯罪)(\d)/g,"$11$2につき$3").replace(/^1(人|日|チーム|ギャング|回|台)(\d)/,"1$1につき$2").replace(/([^\d、で])は1(人|日|チーム|ギャング|回)につき/,"$1は1$2につき");
  if((m=/^(.+[てで])も(よい|いい|良い|構わない|かまわない)$/.exec(s))){a=nounGer(m[1]);return a?a+" is allowed":null;}
  if((m=/^(.+?)(変更|中止|延期|中断)(する|になる)(場合|こと)が(ある|あります)$/.exec(s))){a=nounPhrase(m[1].replace(/で$/,"").replace(/[はが、]$/,""));return a?"there may be a "+{変更:"change",中止:"cancellation",延期:"postponement",中断:"interruption"}[m[2]]+" ("+a+")":null;}
  if((m=/^(.+?)は(.+?)が(決める|決定する|判断する|対応する|行う|担当する)$/.exec(s))){a=nounPhrase(m[1]);b=nounPhrase(m[2]);return a&&b&&PEOPLE.test(b)?b+" "+{決める:"decide",決定する:"decide",判断する:"decide",対応する:"handle",行う:"handle",担当する:"handle"}[m[3]]+" "+a:null;}s=s.replace(/^[、\s　]+|[、\s　]+$/g,"");if(!s)return "";
  /* 「Aは禁止、Bは可能」「Aは可能だが、Bは禁止」: 2つの文に分ける。まぜて訳すと意味が逆になる */
  if((m=/^(.+?(?:禁止|不可|可能|可|必須|自由|例外))(だが|ですが|、ただし|、)、?(.+)$/.exec(s))&&/(禁止|不可|可能|可|必須|自由|例外|必要|まで|こと)$/.test(m[3])){a=core(m[1]);b=core(m[3]);return a&&b?a+(m[2]==="、"?"; ":", but ")+b:null;}
  if(/(禁止|不可).+(可能|可|自由)|(可能|自由).+(禁止|不可)/.test(s))return null;
  /* 条件を前に出す */
  if((m=/^(.+?)(場合には|場合は|場合、|場合|際には|際は|際、|時には|時は|とき、|ときは)、?(.+)$/.exec(s))&&m[3].length>1&&!/^(の|が|を|に|も|と)/.test(m[3])){
    var x=m[1].replace(/の$/,""),isIf=/^場合/.test(m[2]);a=clauseFin(x);if(!a){b=nounPhrase(x);a=b?(isIf?"in the case of ":"during ")+b:null;}else a=(isIf?"if ":"when ")+a;b=core(m[3]);return a&&b?a+", "+b:null;}
  if((m=/^(.+?)(後は|後に|後、|たら、|てから、?|前に|前は|前、|までは|中は|中、|中に|以外は|以外、|以外で|以外の人は|ため、)、?(.+)$/.exec(s))&&!/^(の|が|を|と)/.test(m[3])){
    var k=m[2],y=m[1];b=core(m[3]);
    if(/^たら/.test(k)){a=clauseFin(y+"た");a=a&&"once "+a;}else if(/^てから/.test(k)){a=nounGer(y+"て");a=a&&"after "+a;}
    else{a=nounPhrase(y)||nounGer(y);var c1=/^までは/.test(k)?clauseFin(y):null;a=a&&(/^後/.test(k)?"after ":/^前/.test(k)?"before ":/^までは/.test(k)?"until ":/^中/.test(k)?"during ":/^ため/.test(k)?"because of ":"except for ")+a;if(c1)a="until "+c1;}
    if(a&&b)return a+", "+b;}
  /* 「開始時刻の10分前に」「終了後30分間は」 */
  if((m=/^(.+?)の?(\d+(?:分|時間|日|週間|か月|秒))(前|後)(までに|までは|に|から|は)?、?(.+)$/.exec(s))){a=nounPhrase(m[1]);b=core(m[5]);var nn=tok(m[2])[0].en;return a&&b?(m[4]==="までに"?"at least ":m[4]==="までは"?"until ":m[4]==="から"?"from ":"")+nn+" "+(m[3]==="前"?"before ":"after ")+a+", "+b:null;}
  if((m=/^(.+?)(は|が)?自由$/.exec(s))){a=nounPhrase(m[1]);return a?"there are no restrictions on "+a:null;}
  if((m=/^(.+?)は(.*?)(行う|行なう)(こと)?$/.exec(s))&&DICT[m[1]]&&DICT[m[1]].b)return order(m[2]+m[1]+"する",false);
  if((m=/^(.+?)(のみ|だけ)(が|を)?(.+?)(可能|可|できる|できます|OK)$/.exec(s))){a=nounPhrase(m[1]);var vt=DICT[m[4].replace(/が$/,"")];if(!a||!vt||!vt.b)return null;return "only "+a+(PEOPLE.test(a)?" may "+vt.b.replace(/ in$/,""):" may be "+inflect(vt.b,1));}
  if((m=/^(.+?)の(使用|利用|所持|参加|持ち込み|購入|販売|出動|配置|設置)(?:できる数)?は、?(.*?)(最大)?(\d+)(人|名|個|台|本|枚|発|体|つ|組)(まで|以下|のみ)?$/.exec(s))&&(m[4]||m[7])){a=nounPhrase(m[1]);if(!a)return null;var per=m[3]?argText(parse(tok(m[3])).args):"";if(m[3]&&!per)return null;
    var one=m[5]==="1",x2=one?a.replace(/ies$/,"y").replace(/([^s])s$/,"$1"):a;return "up to "+m[5]+" "+x2+(m[2]==="参加"?" may participate":" may be "+inflect(DICT[m[2]].b,1))+(per?" "+per:"");}
  /* 文の終わりの言い方 */
  s=s.replace(/(です|とする|とします|となる|となります|になります|になる|である)$/,"");
  if((m=/^(.+?)(も)?(は|を|が)?(、)?(原則|全面的に|一切|絶対|すべて|厳)?(禁止|不可|NG)(し|する|します)?$/.exec(s))){ // 「AはBを禁止」「Aでの使用禁止」
    a=split(m[1]);if(!a)return null;return a.s?a.s+" may not "+a.v:a.n+" "+be(a.n)+(m[5]==="原則"?" generally":" ")+(m[5]==="原則"?" prohibited":m[5]==="一切"||m[5]==="絶対"||m[5]==="厳"?"strictly prohibited":"prohibited");}
  if((m=/^(.+?)(も)?(は|が)?(可能|可|できる|できます|OK|許可|認める)$/.exec(s))){a=split(m[1]);if(!a)return null;return a.s?a.s+" may "+a.v:a.n+" "+be(a.n)+" allowed";}
  if((m=/^(.+?)(は|が)?(必須|必要|が必要)$/.exec(s))){a=nounPhrase(m[1].replace(/[はが]$/,""));if(a)return a+" "+be(a)+" required";var h=/^(.+?)(には|は)(.+)が$/.exec(m[1]+(m[2]||""));if(h){a=nounPhrase(h[1]);b=nounPhrase(h[3]);if(a&&b)return b+" "+be(b)+" required for "+a;}return null;}
  if((m=/^(.+?)(は|も)?(例外|対象外|除く)$/.exec(s))){a=nounPhrase(m[1].replace(/を$/,""));return a?a+" "+be(a)+(m[3]==="対象外"?" exempt":" an exception").replace(/^( an exception)$/,isPl(a)?" exceptions":" an exception"):null;}
  if((m=/^(.+?)(は)?、?(BAN対象|BANの対象|BAN|処分対象|処分の対象|罰則の対象|警告の対象|警告対象)$/.exec(s))){a=nounPhrase(m[1]);return a?a+" "+be(a)+" subject to "+(/BAN/.test(m[3])?"a ban":/警告/.test(m[3])?"a warning":"penalties"):null;}
  if(/^(BAN対象|BANの対象|BAN)$/.test(s))return "violations are subject to a ban";
  if((m=/^(.+?)(を)(推奨|おすすめ)(する|します)?$/.exec(s))){a=nounPhrase(m[1]);return a?a+" "+be(a)+" recommended":null;}
  if((m=/^(.+?)(は|が|に)?(なし|ない|ありません|無し)$/.exec(s))&&!/(し|か|ら|わ|さ|た|ま|ば|が|て|き|け|め|れ|え|せ)ない$/.test(s)){a=nounPhrase(m[1].replace(/に(上限|制限)$/,"の$1"));return a?"there "+(isPl(a)?"are":"is")+" no "+a:null;}
  if((m=/^(.+?)は(.+?)(まで|以上|以下|以内|未満)$/.exec(s))){a=nounPhrase(m[1]);var n=parse(tok(m[2]+(m[3]==="以内"?"":m[3])));if(a&&n.np&&n.num){var lim=(n.args.length?" "+argText(n.args):"");
      return /number of|limit|fee|time|price|period/.test(a)?"the "+a+" is "+n.np+lim:(/ (people|person|vehicles?)$/.test(n.np)?n.np.replace(/ (people|person|vehicles?)$/," ")+plural(a):n.np+" "+plural(a))+(isPl(n.np)?" are":" is")+" allowed"+lim;}
    if(a&&m[3]==="以内"){b=nounPhrase(m[2]);return b?a+" must be within "+b:null;}}
  /* 「準重強盗で3個、重強盗以上で5個」 */
  if(/^[^、]+で\d+[^\d、で]{1,2}(、[^、]+で\d+[^\d、で]{1,2})+$/.test(s)){b=s.split("、").map(function(x){var q=/^(.+)で(\d+.+)$/.exec(x),w=nounPhrase(q[1]);return w&&tok(q[2])[0].en+" in "+w;});return b.every(Boolean)?b.join(", "):null;}
  /* 命令 */
  if((m=/^(.+?)(ないこと|ないでください|ないようにすること|ないようにする|てはいけない|てはならない|ではならない|ではいけない|べからず)$/.exec(s))){return order(m[1]+(/^ない/.test(m[2])?"ない":/^で/.test(m[2])?"で":"て"),true);}
  if((m=/^(.+?)(ようにすること|ようにする|ようにしてください|こと|事)$/.exec(s)))return order(m[1],false);
  if((m=/^(.+?)は、?(.+)$/.exec(s))&&!/[るたいすくうむぶつ]$/.test(m[2])&&!/ください$/.test(m[2])){a=nounPhrase(m[1]);b=nounPhrase(m[2]);if(a&&b){if(/^¥/.test(b))a="the "+a.replace(/^the /,"");return a+" "+be(a)+" "+b;}}
  var r=parse(tok(s));if(r.bad)return null;
  if(r.v)return order(s,false);
  return nounPhrase(s);}
function nounGer(s){var r=parse(tok(s));if(r.bad)return null;if(!r.v&&!r.np&&r.coord.length)return join(r.coord.map(function(c){return vp(c.args,c.v,"ger");}),"and");return null;}
/* 「〜は〜の使用(が禁止・可能)」を、人が主語なら {s,v}、そうでなければ {n} にする */
var PEOPLE=/^(all |other )?(\S+ )?(players?|people|persons?|members|citizens?|White Citizens?|Black Citizens?|participants|gangs?|doctors?|PD|EMS|mechanics?|staff|criminals?|offenders?|everyone|spectators|representatives?|new players|minors|patients|criminal side|PD side)( who .*| under \d+)?$/;
function split(s){var m=/^(.+?)(は|が)、?(.+)$/.exec(s);if(m&&m[2]==="が"&&/(している|した|する|された|の)[^のこと]/.test(m[3])&&!/ない人が/.test(s))return null;var a,b;s=s.replace(/、$/,"");
  if(m){a=nounPhrase(m[1]);if(a&&PEOPLE.test(a)){b=nounPhrase(m[3].replace(/[をはが]$/,""));var r=parse(tok(m[3].replace(/[をはが]$/,"")));if(!r.bad&&(r.v||r.gv)){var v=r.gv?{b:r.gv.b,f:"plain"}:r.v.v,ar=(r.gv?[]:r.v.args).concat(r.args);
        if(r.gv){var q=/^(.+?)の([^の]+)$/.exec(m[3].replace(/[をはが]$/,""));if(q){var o=nounPhrase(q[1]);if(o)ar=[{en:o,p:"を"}];}}
        return {s:a,v:vp(ar,v,"imp")};}
      var ge=/^(.+)(こと|行為)$/.exec(m[3].replace(/[をはが]$/,""));if(ge){r=parse(tok(ge[1]));if(!r.bad&&r.v&&!r.coord.length)return {s:a,v:vp(r.v.args,r.v.v,"imp")};}}
    if(a){b=nounPhrase(m[3].replace(/[をはが]$/,""));if(b)return {n:b+" for "+a};}return null;}
  a=nounPhrase(s);return a?{n:a}:null;}
function order(s,neg){var r=parse(tok(s));if(r.bad)return null;if(!r.v&&r.np&&r.gv){r.v={args:r.args,v:{b:r.gv.b,f:"plain"}};r.args=[];}
  if(!r.v&&!r.coord.length)return null;
  var parts=r.coord.concat(r.v?[{args:r.v.args.concat(r.args),v:r.v.v}]:[]),sj="",last=parts[parts.length-1];
  parts.forEach(function(p){p.args=p.args.filter(function(a){if((a.p==="は"||a.p==="が")&&!sj&&PEOPLE.test(a.en)){sj=a.en;return false;}if(a.p==="は"){a.p="を";a.t=1;}return true;});});
  if(!sj&&!neg&&/^(start|end|open|close|resume)$/.test(last.v.b)&&parts.length===1){var tp=last.args.filter(function(a){return a.p==="を"&&a.t;})[0];if(tp){last.args.splice(last.args.indexOf(tp),1);return vp([{en:tp.en,p:"は"}].concat(last.args),last.v,"fin");}}
  if(last.v.f==="nreq"||last.v.f==="neg")neg=true;
  if(last.v.f==="can"||last.v.f==="cannot")return (sj||"you")+(last.v.f==="can"?" may ":" may not ")+vp(last.args,{b:last.v.b,f:"plain"},"imp");
  if(last.v.f==="pas"||last.v.f==="cont"||last.v.f==="past")return vp((sj?[{en:sj,p:"は"}]:[]).concat(last.args),last.v,"fin");
  var list=parts.map(function(p){return vp(p.args,{b:p.v.b,f:p.v.f==="paste"?"paste":"plain"},"imp");});
  if(neg&&list.length>1){var w=list.pop();return (sj?sj+" must ":"")+join(list,"and")+(sj?" and must not ":", and do not ")+w;}
  var e=join(list,"and");return sj?sj+(neg?" must not ":" must ")+e:(neg?"do not ":"")+e;}

/* ---------- 対訳を引く ---------- */
var TM={},TN={},WORDS={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,single:1};
function norm(s){return String(s).replace(/[Ａ-Ｚａ-ｚ０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248);}).replace(/／/g,"/").replace(/[ \t　]+/g," ").replace(/[。.]+$/,"").trim();}
var NEG=/禁止|不可|NG|[^少危]な(い|く|し)|ません|ず(に|、|$)|べからず|対象外|除く|以外|未満|例外/,ENEG=/\b(not|no|never|prohibit\w*|cannot|without|except\w*|non-\w+|exempt|less than|under|only|banned|limit\w*|until|must stop|avoid|refuse|don.t|refrain)\b/i;
function nums(s){return (s.match(/\d+/g)||[]).map(Number);}
function enNums(s){var o=[];s.replace(/\d+|\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/gi,function(x){o.push(/\d/.test(x)?Number(x):WORDS[x.toLowerCase()]);return x;});return o;}
function learn(ja,en){ja=norm(ja);if(!ja||!en)return;if(!TM[ja])TM[ja]=en;
  var a=nums(ja),b=enNums(en);if(a.length&&a.length===b.length&&new Set(a).size===a.length&&a.slice().sort().join()===b.slice().sort().join()&&!/億|万|[:：]\d/.test(ja)){var k=ja.replace(/\d+/g,"#");if(!TN[k])TN[k]={a:a,en:en};}}
function sents(s){return s.split(/(?<=。)|\n|(?=※)/).map(function(x){return x.trim();}).filter(Boolean);}
function enSents(s){return s.split(/\n|(?<=[.!?)])\s+(?=[A-Z*(“])/).map(function(x){return x.trim();}).filter(Boolean);}
function train(pairs){pairs.forEach(function(p){if(!p[0]||!p[1])return;learn(p[0],p[1]);var a=sents(p[0]),b=enSents(p[1]);
  if(a.length>1&&a.length===b.length&&a.every(function(x,i){return NEG.test(x)===ENEG.test(b[i])&&nums(x).length===enNums(b[i]).length;}))a.forEach(function(x,i){learn(x.replace(/^※/,""),b[i].replace(/^(Note: |\*)/,""));});});}
function memory(s){var k=norm(s);if(TM[k])return TM[k];var q=TN[k.replace(/\d+/g,"#")];if(!q)return null;var n=nums(k),bad=false;
  var e=q.en.replace(/\d+|\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/gi,function(x){var v=/\d/.test(x)?Number(x):WORDS[x.toLowerCase()],i=q.a.indexOf(v);if(i<0){bad=true;return x;}return n[i]===v?x:String(n[i]);});
  return bad||n.some(function(v,i){return (v===1)!==(q.a[i]===1);})?null:e;}

/* ---------- 外から使う ---------- */
var CJK=/[\u3040-\u30ff\u3400-\u9fff]/;
var AWK=/\b(during|after|before|except for|while) .*\b(during|after|before|except for) |\b(ing|than \w+ below|by to|as excluding|thats|agains|outs|ins) |\b(accept a job|clocking (in|out)|crutches)\b|\bthat you [^,]*\b(and|that|who) |\b(who|that) .*\b(who|that) |, etc\. \w|\bbefore green|\bat least \w+ (fee|price)|\b(vaults?|barrier) \w+ing|during \w+ using|ing (inside|outside) (airplane|the)|^\S+ing for |\b(?<w>\w{4,}) \k<w>\b| 1 \w+s\b|^\d+ \w+s? in .* in |to hostages|\bis only|are only|\d+ (?:\w+ )?in .* in \d|: \d+ in .* in |PD may not take/i;
function sentence(s){var m,pre="",out;s=s.trim().replace(/^[・•]\s*/,function(){pre="• ";return "";});if(!s)return "";
  if(!CJK.test(s))return pre+s;
  var note=/^※/.test(s);if(note)s=s.replace(/^※\s*/,"");var stop=/。$/.test(s);s=s.replace(/。$/,"");
  out=memory(s);
  if(!out&&(m=/^([^、。]{1,24})[：:](?!\d)\s*(.+)$/.exec(s))){var l=memory(m[1])||nounPhrase(m[1]),r=sentence(m[2]);out=l&&r?cap(l)+": "+r.replace(/^Note: /,""):null;if(!out)return null;}
  if(!out&&(m=/^[（(](.+)[）)]$/.exec(s))){r=sentence(m[1]);return r?"("+r+")":null;}
  if(!out&&(m=/^(.+?)[（(]([^）)]+)[）)](.*)$/.exec(s))){r=sentence(m[1]+m[3]);var i=memory(m[2])||nounPhrase(m[2])||core(m[2]);return r&&i&&!CJK.test(i)?(note?"Note: ":"")+r.replace(/\.$/,"")+" ("+i.replace(/\.$/,"")+")"+(stop||note?".":""):null;}
  if(!out){var lead="";s=s.replace(/^(ただし|また|なお|その場合は|その場合|その際は|その際|そのため|例)、?/,function(x,w){lead={ただし:"However, ",また:"Also, ",なお:"Note that ",その場合は:"In that case, ",その場合:"In that case, ",その際は:"When doing so, ",その際:"When doing so, ",そのため:"Therefore, ",例:"Example: "}[w];return "";});
    if(/(金庫|帳)|から.*から|まで.*まで|より|について.*について/.test(s)&&!/[0-9]/.test(s)&&/(金庫|より|から.*から)/.test(s))return null;
    out=core(norm(s));if(s.replace(/[A-Za-z0-9_ ]+/g,"x").length>34||AWK.test(out)||!out||CJK.test(out)||/undefined|null| to to | in in |may not \d|^(in|to|at|with|from|by|and) .{0,40}$|\b(in|to|at|with) (during|while|in|to|at|inside|outside|except)\b|(.*, ){4}/.test(out))return null;
    if(NEG.test(s.replace(/少ない|危ない/g,""))&&!ENEG.test(out))return null; // 打ち消しが消えた訳は出さない
    if(!NEG.test(s)&&!/自由/.test(s)&&/\b(not|prohibited|no|never)\b/i.test(out))return null;
    var a=nums(s).filter(function(n){return n;}),flat=out.replace(/,/g,"");if(!/億|万|月|時/.test(s)&&a.filter(function(n){return !(n===1&&/1[^\d、]{1,6}につき/.test(s));}).some(function(n){return flat.indexOf(String(n))<0;}))return null; // 数字が落ちた訳は出さない
    [[/\btake permission\b/g,"get permission"],[/\b[Aa]fter (event|scene|race) ending\b/g,"after the $1 ends"],[/\bbefore starting\b/g,"before the start"],[/\bPutting in\b/g,"Adding"],[/\bIf you went down\b/gi,"if you are downed"],[/\bgather to (meeting places?)/g,"gather at the meeting place"],[/\b(tak(?:e|ing)) hostage ([^,.]+?)(?= is | are |$)/g,"$1 $2 hostage"],[/\babusive language to /gi,"abusive language toward "],[/^(if you receive \d+ warnings?), violations are subject to a ban$/i,"$1, you will be banned"],[/, carry out warning$/g,", you will receive a warning"],[/\bcarry out warning\b/g,"give a warning"],[/\bthe same the other party\b/g,"the same person"],[/\bthe other party (that|who) (are|is)\b/g,"someone who is"],[/\brace the courses\b/g,"race courses"],[/\bto the waters\b/g,"into the water"],[/\bbeing put on handcuffs\b/g,"handcuffed"],[/\byou may not hold$/,"it may not be held"],[/\byou may not hold\./,"it may not be held."],[/\bif you violated\b/gi,"if you break a rule"],[/\bIf you received (\d+) times warning\b/gi,"if you receive $1 warnings"],[/^arrest$|, arrest$/g,", you will be arrested"],[/\bIf are stolen (\w+)/gi,"if your $1 are stolen"],[/\bother gang vehicles\b/g,"other gangs' vehicles"],[/ prohibited to minors/g," prohibited"],[/\bup to (\d+) times? participation per (\w+) is allowed/i,function(x,n,w){return "each "+w+" may participate "+(n==="1"?"only once":"up to "+n+" times");}],[/\bduring wedding\b/g,"during weddings"],[/\bin rain\b/g,"in case of rain"],[/in the case of rain, cancel/g,"in case of rain, it will be canceled"],[/\bhave question\b/g,"have a question"],[/\b(before|after) (start|end) time\b/g,"$1 the $2 time"],[/\b(drive|use|carry|return|repair|steal|take) (ambulance|vehicle|helicopter|gun|weapon|mask)\b(?!s)/g,"$1 the $2"],[/\b(to|at|in) main police station\b/g,"$1 the main police station"],[/\bBefore the start time (\d+ \w+)/gi,"$1 before the start time"],[/000s\b/g,"000"],[/\bstart(s?) every (\w+) from /g,"start$1 every $2 at "],[/\bEntering in vehicles\b/gi,"entering in a vehicle"]].forEach(function(x){out=out.replace(x[0],x[1]);});
    out=(lead?lead+out:cap(out)).replace(/\s+/g," ").replace(/ ,/g,",");if(stop||/ (is|are|must|may|not) |^(Do not|Always)/.test(out))out+=".";}
  else if(stop&&!/[.!?)]$/.test(out))out+=".";
  return pre+(note&&!/^(Note|Exception|\*)/.test(out)?"Note: ":"")+out;}
/* 文章を訳す。1文でも訳せなければ null(日本語のまま見せる) */
function text(ja){ja=String(ja||"");if(!ja.trim())return "";if(!CJK.test(ja))return ja;var whole=memory(ja);if(whole)return whole;
  var lines=ja.split("\n"),out=[];for(var i=0;i<lines.length;i++){var parts=sents(lines[i]),l=[];for(var j=0;j<parts.length;j++){var e=sentence(parts[j]);if(e===null)return null;l.push(e);}out.push(l.join(" "));}
  return out.join("\n");}
/* 題名(文の終わりの点を付けない) */
var one={"Basics":"Basic","Events":"Event"};function title(ja){ja=String(ja||"").trim();if(!CJK.test(ja))return ja;var e=memory(ja),m;if(e)return e;
  if((m=/^「(.+)」(を更新しました|の章を追加しました|の章をなくしました)$/.exec(ja)))return {を:"Updated “",の:"“"}[m[2][0]]+(title(m[1])||m[1])+(m[2][0]==="を"?"”":m[2].indexOf("追加")>0?"” chapter added":"” chapter removed");
  if((m=/^(.+)(ルール|について|のお知らせ|の追加|の変更|の更新|の改定|のお願い)$/.exec(ja))&&(e=title(m[1])))return e.replace(/\b(Basics|Events|Gangs|Crimes|Races|Weapons|Vehicles|Shops|Drugs|Jobs)$/,function(x){return x==="Basics"?"Basic":x.slice(0,-1);})+{ルール:" Rules",について:"",のお知らせ:" Announcement",の追加:" Added",の変更:" Changed",の更新:" Updated",の改定:" Revised",のお願い:": Request"}[m[2]];
  if(/[・、]/.test(ja)&&(m=ja.split(/[・、]/).map(title)).every(Boolean))return m.length>2?m.slice(0,-1).join(", ")+" & "+m[m.length-1]:m.join(" & ");
  e=nounPhrase(norm(ja))||text(ja);if(!e||CJK.test(e))return null;return e.replace(/\.$/,"").replace(/(^|\s)([a-z])(?=[a-z]{3})/g,function(x,a,b){return a+b.toUpperCase();}).replace(/^./,function(x){return x.toUpperCase();});}
root.RMTranslate={train:train,text:text,title:title,sentence:sentence,memory:memory,split:sents};
})(typeof window==="undefined"?globalThis:window);
