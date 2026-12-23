自動翻訳で使う、外から取り込んだもの(このサイトの中だけで動き、文章を外へ送らない)
- model.part*.bin / lex.bin / vocab.bin: Mozilla の Firefox 翻訳モデル 日本語→英語 (base, cjk_icu_base_U4VUAW3STh-bF0Sr-dX69g)。gzip をそのまま分けたもの。
  https://github.com/mozilla/firefox-translations-models  Mozilla Public License 2.0 (LICENSE-MPL-2.0.txt)
- bergamot-translator-worker.js / .wasm / translator-worker.js: @browsermt/bergamot-translator 0.4.9
  https://github.com/browsermt/bergamot-translator  Mozilla Public License 2.0
- words.txt: 英単語の一覧(訳に知らない単語が無いかの検査用)。wordlist-english 1.2.1 / SCOWL (words-COPYRIGHT.txt)
