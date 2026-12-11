# portfolio

作品のリンク集サイト。HTML・CSS・少しの JavaScript だけの静的サイトで、ビルドはありません。

| ファイル | 中身 |
|---|---|
| `index.html` | ページ本体（作品カードと連絡先） |
| `style.css` | 見た目（スマホ対応・ダークモード対応） |
| `script.js` | スクロールで出るアニメーションと、発表資料のビューア |
| `slides/` | 発表資料の PDF と、ビューア用の画像（`slides/<名前>/01.webp` …） |
| `images/` | 作品カードのサムネイルと、共有用の画像 `og.jpg`（1200×630） |
| `favicon.svg` | タブのアイコン |

## 更新のしかた

1. `index.html` を編集する。作品を足すときは `<article class="work">…</article>` を1つコピーして書き換える
2. 発表資料は `slides/` に PDF を置き、ビューア用にページを画像にする（1600×900 の WebP、`01.webp` から連番）

   ```bash
   mkdir -p slides/名前 && pdftoppm -scale-to-x 1600 -scale-to-y 900 -png slides/名前.pdf /tmp/p
   # できた PNG を WebP にして slides/名前/01.webp, 02.webp … に置く
   ```

   リンクには `data-deck="名前" data-count="枚数" data-title="資料の題"` を付ける。JavaScript が動かない環境では PDF がそのまま開く
3. `git push` すると Vercel が自動で公開し直す

## 手元で見る

```bash
python3 -m http.server 8000   # http://localhost:8000
```
